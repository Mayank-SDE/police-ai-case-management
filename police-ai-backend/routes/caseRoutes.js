import express from "express";
import {
  uploadCases,
  getAllCases,
  searchCases,
  getCaseById,
  aiSearchCases
} from "../controllers/caseController.js";

const router = express.Router();

// Upload new cases
router.post("/upload", uploadCases);

// Get all cases
router.get("/", getAllCases);

// Search cases using AI-based keyword matching
router.get("/search", searchCases);

// New: AI-powered search 🧠✨
router.get("/ai-search", aiSearchCases);

// Get a specific case by ID
router.get("/:id", getCaseById);



export default router;
