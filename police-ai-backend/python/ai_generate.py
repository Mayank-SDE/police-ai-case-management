import sys
import json
import google.generativeai as genai
import time
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Read Gemini API Key
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')

try:
    genai.configure(api_key=GEMINI_API_KEY)
    model = genai.GenerativeModel('gemini-2.5-flash-preview-04-17')
except Exception as e:
    print(json.dumps({"error": str(e)}))
    sys.exit(1)

def call_gemini_for_summary(case_data_text):
    prompt = f"""
    Create a short 2-line professional summary of this case:
    {case_data_text}
    Only return the summary text.
    """
    try:
        time.sleep(2)
        response = model.generate_content(prompt)
        return response.text.strip() if response.parts else "No summary generated."
    except Exception as e:
        return f"Error generating summary: {e}"

def call_gemini_for_priority(case_data_text):
    prompt = f"""
    Based on the following case, assign a Priority (High, Medium, or Low) and explain why:
    {case_data_text}
    
    Return strictly in this format:
    Priority Level: <High/Medium/Low>
    Reasoning: <short reasoning>
    """
    try:
        time.sleep(3)
        response = model.generate_content(prompt)
        return response.text.strip() if response.parts else "No priority generated."
    except Exception as e:
        return f"Error generating priority: {e}"

def main():
    # Read JSON input from command line
    input_json = sys.argv[1]
    case_data = json.loads(input_json)

    case_text = "\n".join([f"{k}: {v}" for k, v in case_data.items() if v])

    summary = call_gemini_for_summary(case_text)
    priority = call_gemini_for_priority(case_text)

    output = {
        "summary": summary,
        "priority": priority
    }

    print(json.dumps(output))  # IMPORTANT: output to stdout

if __name__ == "__main__":
    main()
