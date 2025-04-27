// src/data/uploaded_cases.ts

import { UploadedCaseItem } from "../types/uploaded_case";

const uploadedCasesData: UploadedCaseItem[] = [
  {
    title: "Vandalism reported at Sunset Park",
    age: 17,
    gender: "Male",
    race: "Hispanic",
    dateOfIncident: "2024-03-15",
    location: "Sunset Park",
    city: "Brooklyn",
    state: "NY",
    county: "Kings",
    fullAddress: "123 Sunset Blvd, Brooklyn, NY 11220",
    latitude: 40.6453,
    longitude: -74.0120,
    agency: "NYPD 72nd Precinct",
    forceLevel: "Non-lethal",
    fullDescription: "A minor vandalism incident reported at Sunset Park. Investigation ongoing.",
    caseType: "Vandalism",
    status: "Investigation Ongoing",
  },
  {
    title: "Missing Child reported at Central Park",
    age: 8,
    gender: "Female",
    race: "Caucasian",
    dateOfIncident: "2024-02-10",
    location: "Central Park",
    city: "New York",
    state: "NY",
    county: "New York",
    fullAddress: "5th Ave, New York, NY 10022",
    latitude: 40.7851,
    longitude: -73.9683,
    agency: "NYPD Central Park Precinct",
    forceLevel: "Physical",
    fullDescription: "A missing child case at Central Park, search operations ongoing.",
    caseType: "Missing Person",
    status: "Investigation Ongoing",
  },
];

export default uploadedCasesData;
