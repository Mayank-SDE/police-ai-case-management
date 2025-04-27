import Case from "../models/Case.js";
import { spawn } from "child_process";
import axios from "axios";

// Helper: Generate AI Summary and Priority
async function generateSummaryAndPriority(caseItem, totalCases) {
  if (totalCases <= 15) {
    return new Promise((resolve, reject) => {
      const python = spawn('python', ['./python/ai_generate.py', JSON.stringify(caseItem)]);

      let data = '';
      let error = '';

      python.stdout.on('data', (chunk) => {
        data += chunk.toString();
      });

      python.stderr.on('data', (chunk) => {
        error += chunk.toString();
      });

      python.on('close', (code) => {
        if (code !== 0) {
          console.error("Python error:", error);
          reject(new Error(error));
        } else {
          try {
            const parsed = JSON.parse(data);
            resolve(parsed);
          } catch (e) {
            console.error("Parsing error:", data);
            reject(new Error('Failed to parse Python response'));
          }
        }
      });
    });
  } else {
    const huggingFaceURL = "https://api-inference.huggingface.co/models/google/flan-t5-base";
    const headers = {
      Authorization: `Bearer ${process.env.HF_API_KEY}`,
      "Content-Type": "application/json",
    };

    const summaryPrompt = `Summarize this case: ${JSON.stringify(caseItem)}`;
    const priorityPrompt = `Assign High, Medium, Low priority and reasoning: ${JSON.stringify(caseItem)}`;
    const actionPrompt = `Suggest a next action for the following case: ${JSON.stringify(caseItem)}`;

    try {
      const [summaryResponse, priorityResponse, actionResponse] = await Promise.all([
        axios.post(huggingFaceURL, { inputs: summaryPrompt }, { headers }),
        axios.post(huggingFaceURL, { inputs: priorityPrompt }, { headers }),
        axios.post(huggingFaceURL, { inputs: actionPrompt }, { headers }),
      ]);

      const summary = summaryResponse.data[0]?.generated_text || "Summary not generated.";
      const fullPriorityText = priorityResponse.data[0]?.generated_text || "Priority not generated.";
      const suggestedAction = actionResponse.data[0]?.generated_text || "Action not generated.";

      let priority = "Medium";
      let reasoning = "No reasoning provided";

      if (fullPriorityText.includes("Priority Level:")) {
        const parts = fullPriorityText.split("Reasoning:");
        priority = parts[0].replace("Priority Level:", "").trim();
        reasoning = parts[1]?.trim() || "Reasoning missing";
      }

      return { summary, priority, priorityReasoning: reasoning, suggestedAction };
    } catch (error) {
      console.error("Hugging Face API error:", error.response?.data || error.message);
      return { summary: "Error", priority: "Error", priorityReasoning: "Error", suggestedAction: "Error" };
    }
  }
}

async function generateImageFromSummary(summaryText) {
  const huggingFaceURL = "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2";

  try {
    const headers = {
      Authorization: `Bearer ${process.env.HF_API_KEY}`,
      "Content-Type": "application/json"
    };

    const payload = { inputs: `Realistic crime scene illustration: ${summaryText}` };

    const response = await axios.post(huggingFaceURL, payload, { headers, responseType: 'arraybuffer' });

    const base64Image = Buffer.from(response.data, 'binary').toString('base64');
    const imageUrl = `data:image/png;base64,${base64Image}`;
    return imageUrl;

  } catch (error) {
    console.error("Image generation error:", error.response?.data || error.message);
    // Fallback dummy image if AI generation fails
    return `https://dummyimage.com/600x400/000/fff&text=Crime+Scene`;
  }
}

// Helper: Generate 3D Visualization Placeholder
function generate3DVisualizationPlaceholder(city, name) {
  return `https://dummyimage.com/600x400/000/fff&text=3D+Crime+Scene+in+${encodeURIComponent(city)}+-+${encodeURIComponent(name)}`;
}

// --- Upload Cases Controller ---
export const uploadCases = async (req, res) => {
  try {
    const cases = req.body.cases; // array of cases from frontend
    const totalCases = cases.length;
    const casesToInsert = [];

    for (let caseItem of cases) {

      // 🌟 Here we map fields properly
      const mappedCase = {
        uniqueId: Number(caseItem["Unique ID"]),
        name: caseItem["Name"] || "Unknown",
        age: Number(caseItem["Age"]) || 0,
        gender: caseItem["Gender"] || "Unknown",
        race: caseItem["Race"] || "Unknown",
        imputationProbability: caseItem["Imputation probability"] || "N/A",
        dateOfIncident: caseItem["Date of injury resulting in death (month/day/year)"] || "Unknown",
        locationOfInjury: caseItem["Location of injury (address)"] || "Unknown",
        city: caseItem["Location of death (city)"] || "Unknown",
        state: caseItem["State"] || "Unknown",
        county: caseItem["Location of death (county)"] || "Unknown",
        fullAddress: caseItem["Full Address"] || "Unknown",
        latitude: parseFloat(caseItem["Latitude"]) || 0,
        longitude: parseFloat(caseItem["Longitude"]) || 0,
        agencyInvolved: caseItem["Agency or agencies involved"] || "Unknown",
        forceLevel: caseItem["Highest level of force"] || "Unknown",
        fullDescription: caseItem["Brief description"] || "No description",
        caseType: caseItem["Intended use of force (Developing)"] || "Unknown",
        status: caseItem["Dispositions/Exclusions INTERNAL USE, NOT FOR ANALYSIS"] || "Pending",
      };

      // 🌟 Now generate AI outputs on mappedCase
      const generated = await generateSummaryAndPriority(mappedCase, totalCases);

      const crimeImage = await generateImageFromSummary(generated.summary || mappedCase.fullDescription || "crime scene");
      const frame3D = generate3DVisualizationPlaceholder(mappedCase.city, mappedCase.name);

      const newCase = {
        ...mappedCase, // ✅ Use mapped data
        summary: generated.summary,
        priority: generated.priority,
        priorityReasoning: generated.priorityReasoning,
        suggestedAction: generated.suggestedAction,
        imageUrls: [crimeImage, frame3D].filter(Boolean),
        resolvedStatus: "Pending",
      };

      casesToInsert.push(newCase);
    }

    const savedCases = await Case.insertMany(casesToInsert);
    res.status(201).json(savedCases);

  } catch (error) {
    console.error("Error uploading cases:", error.message);
    res.status(500).json({ error: "Failed to upload cases" });
  }
};


// --- Get All Cases ---
export const getAllCases = async (req, res) => {
  try {
    const cases = await Case.find().sort({ createdAt: -1 });
    res.status(200).json(cases);
  } catch (error) {
    console.error("Error fetching cases:", error.message);
    res.status(500).json({ error: "Failed to fetch cases" });
  }
};

// --- Natural Language Search ---
export const searchCases = async (req, res) => {
  try {
    const { query } = req.query;
    const regex = new RegExp(query, "i");

    const results = await Case.find({
      $or: [
        { fullDescription: regex },
        { summary: regex },
        { priorityReasoning: regex },
        { suggestedAction: regex }
      ]
    });

    res.status(200).json(results);
  } catch (error) {
    console.error("Error searching cases:", error.message);
    res.status(500).json({ error: "Search failed" });
  }
};

// --- Get Case By ID ---
export const getCaseById = async (req, res) => {
  try {
    const caseItem = await Case.findById(req.params.id);
    if (!caseItem) {
      return res.status(404).json({ error: "Case not found" });
    }
    res.status(200).json(caseItem);
  } catch (error) {
    console.error("Error fetching case:", error.message);
    res.status(500).json({ error: "Failed to fetch case" });
  }
};


export const aiSearchCases = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    const regex = new RegExp(query, "i");

    // 1. Find matched cases normally
    const cases = await Case.find({
      $or: [
        { name: regex },
        { city: regex },
        { state: regex },
        { fullDescription: regex },
        { priorityReasoning: regex },
        { suggestedAction: regex },
      ],
    });

    // 2. Prepare text to pass to Gemini
    const caseText = cases.slice(0, 5).map((c) => 
      `Name: ${c.name || "Unknown"}, City: ${c.city}, Status: ${c.status}, Summary: ${c.summary}`
    ).join("\n");

    const prompt = `
You are an intelligent AI police assistant. Analyze the following case data:

${caseText}

Now, based on the user's query "${query}", give a 2-3 line professional and helpful answer.`;

    // 3. Call Gemini API (using your Python script!)
    const python = spawn('python', ['./python/ai_query_answer.py', JSON.stringify(prompt)]);

    let data = '';
    let error = '';

    python.stdout.on('data', (chunk) => {
      data += chunk.toString();
    });

    python.stderr.on('data', (chunk) => {
      error += chunk.toString();
    });

    python.on('close', (code) => {
      if (code !== 0) {
        console.error("Python AI error:", error);
        return res.status(500).json({ error: "AI processing failed" });
      } else {
        try {
          const parsed = JSON.parse(data);
          res.status(200).json({ cases, aiAnswer: parsed.answer });
        } catch (e) {
          console.error("Error parsing Python output:", data);
          res.status(500).json({ error: "Failed to parse AI output" });
        }
      }
    });

  } catch (error) {
    console.error("Error in AI search:", error.message);
    res.status(500).json({ error: "AI search failed" });
  }
};
