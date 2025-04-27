import mongoose from "mongoose";

const caseSchema = new mongoose.Schema({
    uniqueId: Number,                // Unique ID for the case
    name: String,                    // Name of victim/suspect
    age: Number,                     // Age
    gender: String,                  // Gender
    race: String,                    // Race or ethnicity
    imputationProbability: String,   // Imputation probability if any
    dateOfIncident: String,           // Date of incident
    locationOfInjury: String,         // Address where injury happened
    city: String,                     // City
    state: String,                    // State
    county: String,                   // County
    fullAddress: String,              // Full address
    latitude: Number,                 // Latitude coordinate
    longitude: Number,                // Longitude coordinate
    agencyInvolved: String,           // Agency or department involved
    forceLevel: String,               // Level of force used (e.g., Physical, Gunshot)
    fullDescription: String,          // Full description of the incident
    status: String,                   // Status of the case (Pending, Closed, etc.)
    intendedUseOfForce: String,       // Intended use of force (e.g., Arrest, Pursuit)

    // 🌟 AI-Generated Fields
    summary: String,                  // AI generated short summary
    priority: String,                 // AI assigned priority (High/Medium/Low)
    priorityReasoning: String,         // Reasoning behind priority
    suggestedAction: String,           // AI suggested next action (optional)
    imageUrls: { type: [String], default: [] }, // Images (crime illustration + 3D visualization)

    resolvedStatus: { type: String, default: "Pending" }, // Default is Pending

}, { timestamps: true });

const Case = mongoose.model("Case", caseSchema);

export default Case;
