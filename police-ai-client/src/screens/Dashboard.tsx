// src/screens/Dashboard.tsx
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="p-6 animate-fade-in">
      {/* Welcome Message */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-800 dark:text-white mb-3">
          Welcome, {user?.name || "Officer"} 👮‍♂️
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Manage cases swiftly with AI assistance.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* All Cases */}
        <Link
          to="/cases"
          className="group p-6 rounded-3xl bg-white/40 dark:bg-gray-800/40 backdrop-blur-lg shadow-xl flex flex-col items-center justify-center hover:scale-105 hover:shadow-2xl transition-all duration-300"
        >
          <div className="text-5xl mb-3 group-hover:animate-bounce">📂</div>
          <h2 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
            All Cases
          </h2>
          <p className="text-center text-gray-700 dark:text-gray-300 text-sm">
            View, search, and manage all reported investigations.
          </p>
        </Link>

        {/* Upload Cases */}
        <Link
          to="/upload-cases"
          className="group p-6 rounded-3xl bg-white/40 dark:bg-gray-800/40 backdrop-blur-lg shadow-xl flex flex-col items-center justify-center hover:scale-105 hover:shadow-2xl transition-all duration-300"
        >
          <div className="text-5xl mb-3 group-hover:animate-bounce">📄</div>
          <h2 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
            Upload Cases
          </h2>
          <p className="text-center text-gray-700 dark:text-gray-300 text-sm">
            Upload CSVs and auto-generate summaries.
          </p>
        </Link>

        {/* My Profile */}
        <Link
          to="/profile"
          className="group p-6 rounded-3xl bg-white/40 dark:bg-gray-800/40 backdrop-blur-lg shadow-xl flex flex-col items-center justify-center hover:scale-105 hover:shadow-2xl transition-all duration-300"
        >
          <div className="text-5xl mb-3 group-hover:animate-bounce">⚙️</div>
          <h2 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
            My Profile
          </h2>
          <p className="text-center text-gray-700 dark:text-gray-300 text-sm">
            Manage your account and preferences.
          </p>
        </Link>

      </div>
    </div>
  );
};

export default Dashboard;
