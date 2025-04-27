# police-ai

# AI-Powered Police Case Management Web Application

---

## ✨ Project Description

A web application where police officers can:

- Login, Logout, Reset Password
- Upload case `.csv` files
- View, search, and filter cases (including natural language search)
- See case priority scores (AI + Logic-based)
- View AI-summarized case details
- Generate 3D visualizations (text-to-image AI)
- Download case details as PDFs
- Download summary and visualizations

---

## 🛠️ Tech Stack Overview

| Layer | Technology/Service | Free Tier? |
|:-----|:-------------------|:----------|
| Frontend | React.js + Tailwind CSS | ✅ |
| Backend | Node.js + Express.js | ✅ |
| Authentication | Firebase Authentication OR JWT | ✅ |
| Database | MongoDB Atlas (Free Tier 512MB) | ✅ |
| File Parsing | csv-parser (Node.js library) | ✅ |
| AI Summarization | Hugging Face `facebook/bart-large-cnn` | ✅ |
| AI Image Generation | Hugging Face `stable-diffusion-v1-5` | ✅ |
| Hosting Frontend | Vercel (Free Tier) | ✅ |
| Hosting Backend | Render.com (Free Tier) | ✅ |
| PDF Generation | pdf-lib or puppeteer | ✅ |
| Search | Elasticlunr.js / MongoDB Full-Text Search | ✅ |

---

## 🌐 Frontend Features (React.js)

- **Login / Logout / Forgot Password**
- **CSV Upload** (Drag and Drop)
- **Table View** (Paginated, Sortable)
- **Search and Filter**
  - Search by Name, Date, Location, etc.
  - Natural Language Search (AI Embedding based)
- **Case Detail Page**
  - AI-generated Summary
  - AI-generated Visualization
- **Download Options**
  - Download Case Report PDF
  - Download Summary and Visualization
- **Responsive Design** (Desktop & Mobile)

---

## ⚙️ Backend APIs (Node.js + Express.js)

| API Endpoint | Method | Description |
|:------------|:-------|:------------|
| `/api/auth/login` | POST | Login Police Officer |
| `/api/auth/logout` | POST | Logout Officer |
| `/api/auth/forgot-password` | POST | Send password reset email |
| `/api/cases/upload` | POST | Upload CSV and Parse Cases |
| `/api/cases` | GET | Get all cases |
| `/api/cases/:id` | GET | Get case by ID |
| `/api/cases/:id/summary` | GET | Get AI Summary for a case |
| `/api/cases/:id/visualization` | GET | Generate AI Visualization |
| `/api/cases/:id/download-pdf` | GET | Download Case Report as PDF |
| `/api/search` | POST | Search cases (text or natural language) |

---

## 🧠 AI Models Used

- **Summarization**
  - `facebook/bart-large-cnn` (Hugging Face)
- **Natural Language Search**
  - `sentence-transformers/all-MiniLM-L6-v2`
- **Image Generation**
  - `CompVis/stable-diffusion-v1-5` (Text-to-Image)

---

## 📂 Database (MongoDB Atlas)

**Collection:** `cases`

| Field | Type | Description |
|:-----|:----|:------------|
| `_id` | ObjectId | Unique ID |
| `caseId` | Number | Case Unique ID |
| `name` | String | Victim's Name |
| `age` | Number | Age |
| `gender` | String | Gender |
| `race` | String | Race |
| `dateOfInjury` | Date | Date of Incident |
| `locationOfInjury` | String | Address of Incident |
| `latitude` | Number | Latitude |
| `longitude` | Number | Longitude |
| `agencyInvolved` | String | Police Agency |
| `forceUsed` | String | Level of Force |
| `description` | String | Brief Description |
| `disposition` | String | Case Status |
| `useOfForceType` | String | Intended Force Type |
| `summary` | String | AI Generated Summary |
| `visualizationImage` | String (URL) | AI Generated Visualization Image URL |

---

## 🔒 Authentication Flow

- Login using Email/Password (Firebase / JWT)
- Store access tokens in HTTP-only cookies
- Use token-based authentication for protected APIs
- Forgot password sends reset link via Firebase Auth / custom emailer

---

## 🔥 Deployment Plan

- **Frontend (React App)** → Deploy to Vercel (Free Tier)
- **Backend (Node Server)** → Deploy to Render.com (Free Tier)
- **Database (MongoDB Atlas)** → Free Tier 512MB
- **Environment Variables** → Setup `.env` in frontend and backend separately
- **AI API Keys** → Hugging Face Inference API key (free monthly usage)

---

## 🎯 Complete Application Flow

1. Officer logs into system
2. Officer uploads CSV of cases
3. Backend parses and stores cases in MongoDB
4. Cases listed in frontend table
5. Officer can search/filter cases naturally
6. Clicking a case → opens detail page
7. Detail page:
   - AI Summary fetched
   - Visualization Image generated
8. Officer can download:
   - Case PDF report
   - Summary + Visualization bundle
9. Officer logs out securely

---

> 🚀 Built with ❤️ to empower investigations faster, smarter, and with AI.

# Documentation

### Our application user data

```json
[
  {
    "id": 1,
    "name": "Officer John Carter",
    "badge_number": "NY12345",
    "rank": "Sergeant",
    "email": "john.carter@nypd.gov",
    "phone": "+1-212-555-0101",
    "station": "New York Police Department",
    "division": "Homicide",
    "years_of_service": 12,
    "status": "Active",
    "profile_picture_url": "https://randomuser.me/api/portraits/men/1.jpg"
  },
  {
    "id": 2,
    "name": "Detective Sarah Bennett",
    "badge_number": "LA98765",
    "rank": "Detective",
    "email": "sarah.bennett@lapd.gov",
    "phone": "+1-310-555-0115",
    "station": "Los Angeles Police Department",
    "division": "Robbery-Homicide",
    "years_of_service": 8,
    "status": "Active",
    "profile_picture_url": "https://randomuser.me/api/portraits/women/2.jpg"
  },
  {
    "id": 3,
    "name": "Officer Miguel Rivera",
    "badge_number": "TX54321",
    "rank": "Officer",
    "email": "miguel.rivera@dallas.gov",
    "phone": "+1-214-555-0123",
    "station": "Dallas Police Department",
    "division": "Patrol",
    "years_of_service": 5,
    "status": "Active",
    "profile_picture_url": "https://randomuser.me/api/portraits/men/3.jpg"
  },
  {
    "id": 4,
    "name": "Lieutenant Emily Foster",
    "badge_number": "IL67890",
    "rank": "Lieutenant",
    "email": "emily.foster@chicagopd.gov",
    "phone": "+1-312-555-0145",
    "station": "Chicago Police Department",
    "division": "Special Victims Unit",
    "years_of_service": 15,
    "status": "Active",
    "profile_picture_url": "https://randomuser.me/api/portraits/women/4.jpg"
  },
  {
    "id": 5,
    "name": "Captain David Thompson",
    "badge_number": "FL32100",
    "rank": "Captain",
    "email": "david.thompson@miamipd.gov",
    "phone": "+1-305-555-0158",
    "station": "Miami Police Department",
    "division": "Internal Affairs",
    "years_of_service": 20,
    "status": "Active",
    "profile_picture_url": "https://randomuser.me/api/portraits/men/5.jpg"
  }
]

```

### Cases Structure  

```json
[
  {
    "id": 1,
    "title": "Domestic Violence reported at Jones Passage",
    "age": 29,
    "gender": "Other",
    "race": "Asian",
    "dateOfIncident": "2024-11-16",
    "location": "Martin Fords",
    "city": "Port Justinbury",
    "state": "OK",
    "county": "mouth",
    "fullAddress": "3192 Kristi Heights Apt. 611, North Scott, NC 14428",
    "latitude": -39.847027,
    "longitude": -159.466303,
    "agency": "Port Justinbury Sheriff's Office",
    "forceLevel": "Non-lethal",
    "fullDescription": "A Asian other aged 29 was involved in a domestic violence case at Port Justinbury. Authorities are investigating.",
    "summary": "Domestic Violence at Port Justinbury - Investigation Ongoing",
    "priority": "High",
    "caseType": "Domestic Violence",
    "status": "Investigation Ongoing"
  },
  {
    "id": 2,
    "title": "Burglary reported at Joshua Heights",
    "age": 64,
    "gender": "Male",
    "race": "Caucasian",
    "dateOfIncident": "2024-01-08",
    "location": "Wanda Club",
    "city": "West Tamara",
    "state": "RI",
    "county": "mouth",
    "fullAddress": "4619 Dixon Pine, North Misty, NY 80363",
    "latitude": 69.5976245,
    "longitude": -82.370072,
    "agency": "West Tamara Police Department",
    "forceLevel": "Non-lethal",
    "fullDescription": "A Caucasian male aged 64 was involved in a burglary case at West Tamara. Authorities are investigating.",
    "summary": "Burglary at West Tamara - Pending",
    "priority": "Medium",
    "caseType": "Burglary",
    "status": "Pending"
  },
  {
    "id": 3,
    "title": "Shooting reported at Davis Parkways",
    "age": 42,
    "gender": "Female",
    "race": "African American",
    "dateOfIncident": "2024-06-29",
    "location": "Robert Knoll",
    "city": "Allenberg",
    "state": "AL",
    "county": "ville",
    "fullAddress": "1065 John Turnpike, West Christian, MD 65738",
    "latitude": 60.1727145,
    "longitude": -78.389947,
    "agency": "Allenberg Sheriff's Office",
    "forceLevel": "Non-lethal",
    "fullDescription": "A African American female aged 42 was involved in a shooting case at Allenberg. Authorities are investigating.",
    "summary": "Shooting at Allenberg - Investigation Ongoing",
    "priority": "High",
    "caseType": "Shooting",
    "status": "Investigation Ongoing"
  },
  {
    "id": 4,
    "title": "Domestic Violence reported at Gregory Inlet",
    "age": 21,
    "gender": "Other",
    "race": "Hispanic",
    "dateOfIncident": "2023-05-03",
    "location": "Nicholson Shoal",
    "city": "Lauraburgh",
    "state": "MI",
    "county": "ton",
    "fullAddress": "61055 Russo Bypass Suite 345, North Jeffreyborough, MA 51202",
    "latitude": 85.2437635,
    "longitude": -121.827839,
    "agency": "Lauraburgh Police Department",
    "forceLevel": "Physical",
    "fullDescription": "A Hispanic other aged 21 was involved in a domestic violence case at Lauraburgh. Authorities are investigating.",
    "summary": "Domestic Violence at Lauraburgh - Resolved",
    "priority": "High",
    "caseType": "Domestic Violence",
    "status": "Resolved"
  },
  {
    "id": 5,
    "title": "Domestic Violence reported at Andrew Viaduct",
    "age": 63,
    "gender": "Other",
    "race": "Native American",
    "dateOfIncident": "2024-11-30",
    "location": "White Corners",
    "city": "Wendytown",
    "state": "DC",
    "county": "land",
    "fullAddress": "85420 Estes Islands Apt. 651, New Hunter, CO 43375",
    "latitude": -26.3652355,
    "longitude": 78.552334,
    "agency": "Wendytown Sheriff's Office",
    "forceLevel": "Non-lethal",
    "fullDescription": "A Native American other aged 63 was involved in a domestic violence case at Wendytown. Authorities are investigating.",
    "summary": "Domestic Violence at Wendytown - Resolved",
    "priority": "High",
    "caseType": "Domestic Violence",
    "status": "Resolved"
  },
]
```

### Frontend Folder structure
src/
 ├── App.tsx
 ├── components/
 │    ├── Navbar.tsx    ✅ (updated)
 │    ├── Loader.tsx
 │    └── ErrorPage.tsx
 ├── context/
 │    ├── AuthContext.tsx
 │    └── ThemeContext.tsx
 ├── routes/
 │    └── PrivateRoute.tsx
 ├── screens/
 │    ├── Login.tsx
 │    ├── ForgotPassword.tsx
 │    ├── Dashboard.tsx
 │    ├── UploadCases.tsx
 │    ├── AllCases.tsx
 │    ├── CaseDetail.tsx
 │    ├── Statistics.tsx
 │    └── Profile.tsx
 ├── types/
 │    ├── case.ts
 │    └── uploaded_case.ts
 └── utils/
