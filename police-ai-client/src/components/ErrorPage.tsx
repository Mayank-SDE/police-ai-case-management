// src/components/ErrorPage.tsx
import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-6 animate-fade-in">
      
      <div className="space-y-6">
        <h1 className="text-7xl font-extrabold text-indigo-600 dark:text-indigo-400 animate-bounce">
          404
        </h1>

        <p className="text-3xl font-semibold text-gray-800 dark:text-white">
          Oops! Page not found
        </p>

        <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          The page you're looking for doesn’t exist or has been moved.
        </p>

        {/* Button to go back */}
        <Link
          to="/dashboard"
          className="inline-block mt-6 px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-xl transition"
        >
          ⬅️ Go Back to Dashboard
        </Link>
      </div>
      
    </div>
  );
};

export default ErrorPage;
