import { Link } from 'react-router-dom';

const ForgotPassword = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 animate-fade-in">
      <h1 className="text-4xl font-extrabold text-gray-800 dark:text-white mb-8">
        Forgot Password 🔒
      </h1>

      <form className="bg-white/30 dark:bg-gray-800/30 backdrop-blur-md p-8 rounded-2xl shadow-xl w-full max-w-sm space-y-6 transition-all duration-500">

        <div className="space-y-2">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-xl transition-all duration-300"
        >
          Send Reset Link
        </button>

        <div className="text-center">
          <Link
            to="/login"
            className="text-sm text-indigo-500 hover:text-indigo-600 dark:text-indigo-400 dark:hover:text-indigo-500 underline transition"
          >
            Back to Login
          </Link>
        </div>

      </form>
    </div>
  );
};

export default ForgotPassword;
