import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";
import { CaseItem } from "../types/case";

const AllCases = () => {
  const [cases, setCases] = useState<CaseItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCases();
  }, []);

  const fetchCases = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/cases");
      const data = await response.json();
      setCases(data);
      setAiAnswer(null);
    } catch (error) {
      console.error("Error fetching cases:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim() === "") {
      fetchCases();
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`http://localhost:5000/api/cases/ai-search?query=${encodeURIComponent(searchTerm)}`);
      const data = await response.json();

      if (data && Array.isArray(data.cases)) {
        setCases(data.cases);
      } else {
        setCases([]);
      }

      setAiAnswer(data.aiAnswer || null);
    } catch (error) {
      console.error("Error in AI search:", error);
      setCases([]);
      setAiAnswer(null);
    } finally {
      setLoading(false);
    }
  };

  const handleRowClick = (id: string) => {
    navigate(`/cases/${id}`);
  };

  if (loading) return <Loader />;

  return (
    <div className="p-6 animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6 text-center">
        📋 All Cases
      </h1>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8 flex gap-2">
        <input
          type="text"
          placeholder="🔍 Ask AI or search anything..."
          className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button
          type="submit"
          className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-xl transition"
        >
          Search
        </button>
      </form>

      {/* AI Assistant Response */}
      {aiAnswer && (
        <div className="max-w-4xl mx-auto mb-8 p-6 bg-indigo-100 dark:bg-indigo-900 rounded-2xl shadow-lg">
          <h2 className="text-xl font-bold text-indigo-700 dark:text-indigo-300 mb-2">
            🧠 AI Assistant says:
          </h2>
          <p className="text-gray-700 dark:text-gray-200 whitespace-pre-wrap">
            {aiAnswer}
          </p>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md">
          <thead className="bg-indigo-100 dark:bg-indigo-900">
            <tr>
              <th className="py-3 px-6">Name</th>
              <th className="py-3 px-6">Location</th>
              <th className="py-3 px-6">Date</th>
              <th className="py-3 px-6">Priority</th>
              <th className="py-3 px-6">Status</th>
            </tr>
          </thead>
          <tbody>
            {cases.map((caseItem) => (
              <tr
                key={caseItem._id}
                onClick={() => handleRowClick(caseItem._id)}
                className="hover:bg-gray-100 dark:hover:bg-gray-700 transition-all cursor-pointer"
              >
                <td className="py-4 px-6 font-medium text-indigo-600 dark:text-indigo-400">
                  {caseItem.name || "Unknown"}
                </td>
                <td className="py-4 px-6">
                  {caseItem.city || "Unknown"}, {caseItem.state || "Unknown"}
                </td>
                <td className="py-4 px-6">{caseItem.dateOfIncident || "N/A"}</td>
                <td className="py-4 px-6">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    caseItem.priority === "High"
                      ? "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300"
                      : caseItem.priority === "Medium"
                      ? "bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-300"
                      : "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300"
                  }`}>
                    {caseItem.priority || "Medium"}
                  </span>
                </td>
                <td className="py-4 px-6">{caseItem.status || "Pending"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* No results */}
      {cases.length === 0 && (
        <p className="text-center text-gray-600 dark:text-gray-400 mt-10">
          No cases found matching your search. 🕵️‍♂️
        </p>
      )}
    </div>
  );
};

export default AllCases;
