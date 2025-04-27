import sys
import json
import google.generativeai as genai
import os
from dotenv import load_dotenv
import time

# Load .env
load_dotenv()

GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')

try:
    genai.configure(api_key=GEMINI_API_KEY)
    model = genai.GenerativeModel('gemini-2.5-flash-preview-04-17')
except Exception as e:
    print(json.dumps({"error": str(e)}))
    sys.exit(1)

def main():
    prompt = sys.argv[1]

    try:
        time.sleep(1)
        response = model.generate_content(prompt)
        answer = response.text.strip() if response.parts else "No answer generated."
    except Exception as e:
        answer = f"Error: {e}"

    print(json.dumps({"answer": answer}))

if __name__ == "__main__":
    main()
