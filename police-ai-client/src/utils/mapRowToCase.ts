// src/utils/mapRawToCase.ts

import { RawUploadedCase } from "../types/case";
import { CaseItem } from "../types/case";

export function mapRawToCase(raw: RawUploadedCase): Partial<CaseItem> {
  return {
    uniqueId: Number(raw["Unique ID"]),
    name: raw["Name"] || "Unknown",
    age: raw["Age"] ? parseInt(raw["Age"]) : 0,
    gender: raw["Gender"] || "Unknown",
    race: raw["Race"] || "Unknown",
    imputationProbability: raw["Imputation probability"] || "NA",
    dateOfIncident: raw["Date of injury resulting in death (month/day/year)"] || "NA",
    locationOfInjury: raw["Location of injury (address)"] || "NA",
    city: raw["Location of death (city)"] || "NA",
    state: raw["State"] || "NA",
    county: raw["Location of death (county)"] || "NA",
    fullAddress: raw["Full Address"] || "NA",
    latitude: raw["Latitude"] ? parseFloat(raw["Latitude"]) : 0,
    longitude: raw["Longitude"] ? parseFloat(raw["Longitude"]) : 0,
    agencyInvolved: raw["Agency or agencies involved"] || "Unknown",
    forceLevel: raw["Highest level of force"] || "Unknown",
    fullDescription: raw["Brief description"] || "Description not provided.",
    caseType: raw["Dispositions/Exclusions INTERNAL USE, NOT FOR ANALYSIS"] || "Unknown",
    status: "Pending", // default
    intendedUseOfForce: raw["Intended use of force (Developing)"] || "Unknown",

    // Empty AI fields (filled later)
    summary: "",
    priority: "Medium",
    priorityReasoning: "",
    suggestedAction: "",
    imageUrls: [],
    resolvedStatus: "Pending",
  };
}
