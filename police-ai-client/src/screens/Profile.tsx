// src/screens/Profile.tsx
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const Profile = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="p-6 animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-10 text-center">
        🙍‍♂️ My Profile
      </h1>

      <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl max-w-xl mx-auto space-y-8">

        {/* User Info */}
        <div className="space-y-4 text-center">
          <p className="text-xl font-semibold text-gray-800 dark:text-gray-300">
            Name: {user?.name || "N/A"}
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Email: {user?.email || "N/A"}
          </p>
        </div>

        {/* Theme Switch */}
        <div className="flex flex-col items-center space-y-4">
          <button
            onClick={toggleTheme}
            className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-bold transition"
          >
            {theme === "light" ? "Switch to Dark Mode 🌙" : "Switch to Light Mode ☀️"}
          </button>
        </div>

        {/* Logout Button */}
        <div className="flex flex-col items-center">
          <button
            onClick={logout}
            className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-bold transition"
          >
            Logout
          </button>
        </div>

      </div>
    </div>
  );
};

export default Profile;
