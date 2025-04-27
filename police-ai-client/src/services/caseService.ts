import { CaseItem } from "../types/case";
// src/services/caseService.ts
const API_BASE = "http://localhost:5000/api/cases";

export const fetchAllCases = async (): Promise<CaseItem[]> => {
  const response = await fetch(API_BASE);
  if (!response.ok) throw new Error("Failed to fetch cases");
  return response.json();
};

export const fetchCaseById = async (id: string): Promise<CaseItem> => {
  const response = await fetch(`${API_BASE}/${id}`);
  if (!response.ok) throw new Error("Failed to fetch case");
  return response.json();
};

export const searchCases = async (query: string): Promise<CaseItem[]> => {
  const response = await fetch(`${API_BASE}/search?query=${encodeURIComponent(query)}`);
  if (!response.ok) throw new Error("Search failed");
  return response.json();
};

export const uploadCases = async (cases: CaseItem[]): Promise<{ success: boolean; message: string }> => {
  const response = await fetch(`${API_BASE}/upload`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ cases }),
  });
  if (!response.ok) throw new Error("Failed to upload cases");
  return response.json();
};
