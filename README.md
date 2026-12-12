# Police AI Case Management

AI-assisted case management for police teams. Officers upload case records as CSV, and the app uses Google Gemini to write a short summary of each case, assign a priority (High, Medium or Low) with its reasoning, and suggest a next action. Officers can then browse, filter and ask questions about the cases in plain English.

Built for my company's GenAiThon 2025, where it won **2nd place**.

## Features

- **CSV upload:** parse case files in the browser (Papa Parse) and store them in MongoDB
- **Gemini summaries and priority scores:** each uploaded case gets a 2-line summary, a priority level with reasoning, and a suggested action
- **Search:** keyword search across case fields, plus an AI search that answers a natural-language question over the stored cases
- **Dashboard and statistics:** case lists, case detail pages and charts (Recharts)
- **Light and dark themes**, responsive layout, protected routes

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS 4, React Router, Recharts |
| Backend | Node.js, Express 5, Mongoose |
| Database | MongoDB |
| AI | Google Gemini via the `google-generativeai` Python SDK |

## Architecture

```
React client ──REST──▶ Express API ──▶ MongoDB
                           │
                           └─ spawns Python scripts ──▶ Gemini API
                              ai_generate.py      (summary, priority, action)
                              ai_query_answer.py  (natural-language search)
```

The Express controller sends each case to a Python script as JSON and stores the structured result Gemini returns alongside the case.

## API

| Endpoint | Method | Description |
|---|---|---|
| `/api/cases/upload` | POST | Store uploaded cases and generate AI fields |
| `/api/cases` | GET | List all cases |
| `/api/cases/search?q=` | GET | Keyword search |
| `/api/cases/ai-search?q=` | GET | Natural-language question over the cases |
| `/api/cases/:id` | GET | Get one case |

## Run it locally

Requirements: Node.js 18+, Python 3.10+, a MongoDB database and a Gemini API key.

```bash
# backend
cd police-ai-backend
npm install
pip install google-generativeai python-dotenv
# create .env with MONGO_URI, GEMINI_API_KEY and PORT (default 5000)
npm run dev

# frontend
cd ../police-ai-client
npm install
npm run dev
```

`police-ai-backend/data/police-ai-sample-100.json` has sample cases, and `seed.js` loads them.

## Project structure

```
police-ai-backend/   Express API, Mongoose model, Python Gemini scripts
police-ai-client/    React + TypeScript app (screens, context, routes)
```
