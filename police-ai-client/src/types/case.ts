export interface CaseItem {
  _id: string;               // MongoDB ID
  uniqueId: number;           // Unique case ID
  title: string;
  name: string;
  age: number;
  gender: string;
  race: string;
  imputationProbability: string;
  dateOfIncident: string;
  locationOfInjury: string;
  city: string;
  state: string;
  county: string;
  fullAddress: string;
  latitude: number;
  longitude: number;
  agencyInvolved: string;
  forceLevel: string;
  fullDescription: string;
  caseType: string;
  status: string;
  intendedUseOfForce: string;

  // AI fields
  summary: string;
  priority: "High" | "Medium" | "Low";
  priorityReasoning: string;
  suggestedAction: string;
  imageUrls: string[];        // AI generated crime visuals

  resolvedStatus: string;
  createdAt?: string;
  updatedAt?: string;
}
// src/types/raw_uploaded_case.ts
// src/types/raw_uploaded_case.ts

export interface RawUploadedCase {
  "Unique ID": string;
  "Name": string;
  "Age": string;
  "Gender": string;
  "Race": string;
  "Imputation probability": string;
  "Date of injury resulting in death (month/day/year)": string;
  "Location of injury (address)": string;
  "Location of death (city)": string;
  "State": string;
  "Location of death (county)": string;
  "Full Address": string;
  "Latitude": string;
  "Longitude": string;
  "Agency or agencies involved": string;
  "Highest level of force": string;
  "Brief description": string;
  "Dispositions/Exclusions INTERNAL USE, NOT FOR ANALYSIS": string;
  "Intended use of force (Developing)": string;
}

