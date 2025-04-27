// src/screens/UploadCases.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CloudArrowUpIcon } from "@heroicons/react/24/outline";
import Papa, { ParseResult } from "papaparse";
import { RawUploadedCase } from "../types/case";
import { mapRawToCase } from "../utils/mapRowToCase";
import { CaseItem } from "../types/case";
import Loader from "../components/Loader";

const UploadCases = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [parsedCases, setParsedCases] = useState<Partial<CaseItem>[]>([]);
  const [uploading, setUploading] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);

      Papa.parse<RawUploadedCase>(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results: ParseResult<RawUploadedCase>) => {
          const mapped = results.data.map(mapRawToCase);
          setParsedCases(mapped);
        },
        error: (error: Error) => {
          console.error("CSV parsing error:", error);
          alert("❌ Error parsing CSV file.");
        },
      });
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (parsedCases.length === 0) {
      alert("⚠️ Please select and parse a valid CSV file first.");
      return;
    }

    setUploading(true);

    try {
      const response = await fetch("http://localhost:5000/api/cases/upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ cases: parsedCases }),
      });

      if (response.ok) {
        alert("✅ Cases uploaded successfully!");
        setParsedCases([]);
        setSelectedFile(null);
        navigate("/cases"); // Go to All Cases
      } else {
        const errorData = await response.json();
        console.error("Server error:", errorData);
        alert(`❌ Upload failed: ${errorData.error || "Unknown server error"}`);
      }
    } catch (error) {
      console.error("Upload exception:", error);
      alert("❌ An unexpected error occurred during upload.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-6 animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8 text-center">
        📤 Upload New Cases
      </h1>

      <form
        onSubmit={handleUpload}
        className="max-w-4xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg space-y-8"
      >
        {/* Upload Box */}
        <div className="flex flex-col items-center justify-center border-2 border-dashed border-indigo-400 dark:border-indigo-600 rounded-2xl p-8 cursor-pointer transition hover:bg-indigo-50 dark:hover:bg-indigo-900">
          <CloudArrowUpIcon className="h-12 w-12 text-indigo-500 mb-4" />
          <p className="text-gray-700 dark:text-gray-300">
            Drag and drop your CSV file here, or
          </p>
          <label className="mt-2 px-5 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg cursor-pointer transition">
            Browse
            <input
              type="file"
              accept=".csv"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
          {selectedFile && (
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              Selected: {selectedFile.name}
            </p>
          )}
        </div>

        {/* Upload Button */}
        <button
          type="submit"
          className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all duration-300 disabled:opacity-50"
          disabled={uploading}
        >
          {uploading ? "Uploading..." : "Upload Cases"}
        </button>
      </form>

      {/* Loader while uploading */}
      {uploading && (
        <div className="mt-6 flex justify-center">
          <Loader />
        </div>
      )}

      {/* Preview Table */}
      {parsedCases.length > 0 && (
        <div className="mt-10 overflow-x-auto animate-slide-up">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 text-center">
            📝 Preview Parsed Cases
          </h2>

          <table className="w-full text-left bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md">
            <thead className="bg-indigo-100 dark:bg-indigo-900">
              <tr>
                <th className="py-3 px-6">Name</th>
                <th className="py-3 px-6">City</th>
                <th className="py-3 px-6">State</th>
                <th className="py-3 px-6">Date</th>
                <th className="py-3 px-6">Force Level</th>
              </tr>
            </thead>
            <tbody>
              {parsedCases.map((caseItem, idx) => (
                <tr key={idx} className="hover:bg-gray-100 dark:hover:bg-gray-700 transition-all">
                  <td className="py-4 px-6">{caseItem.name || "-"}</td>
                  <td className="py-4 px-6">{caseItem.city || "-"}</td>
                  <td className="py-4 px-6">{caseItem.state || "-"}</td>
                  <td className="py-4 px-6">{caseItem.dateOfIncident || "-"}</td>
                  <td className="py-4 px-6">{caseItem.forceLevel || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UploadCases;
