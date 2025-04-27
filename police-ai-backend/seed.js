import mongoose from "mongoose";
import dotenv from "dotenv";
import Case from "./models/Case.js";
import sampleCases from "./data/police-ai-sample-100.json" assert { type: "json" };

dotenv.config();

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");

    await Case.deleteMany();
    console.log("🧹 Old cases deleted");

    // Map your sample cases
    const mappedCases = sampleCases.map((item) => ({
      uniqueId: item["Unique ID"],
      title: item["Name"],
      age: item["Age"],
      gender: item["Gender"],
      race: item["Race"],
      dateOfIncident: item["Date of injury resulting in death (month/day/year)"],
      address: item["Location of injury (address)"],
      city: item["Location of death (city)"],
      state: item["State"],
      county: item["Location of death (county)"],
      fullAddress: item["Full Address"],
      latitude: item["Latitude"],
      longitude: item["Longitude"],
      agencyInvolved: item["Agency or agencies involved"],
      forceLevel: item["Highest level of force"],
      fullDescription: item["Brief description"],
      summary: item["Summary"],
      priority: item["Priority"],
      priorityReasoning: item["Priority Reasoning"],
      status: item["Status"],
      suggestedAction: item["Suggested Action"],
      imageUrls: item["Image URLs"] ? [item["Image URLs"]] : [],
      resolvedStatus: item["Status"] || "Pending",
    }));

    await Case.insertMany(mappedCases);
    console.log("🌱 Sample cases inserted successfully");

    process.exit();
  } catch (error) {
    console.error("❌ Seeding error:", error.message);
    process.exit(1);
  }
}

seedDatabase();
