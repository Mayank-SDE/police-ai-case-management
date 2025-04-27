import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Login = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // prevent page reload
    try {
      await login(email, password);
      // navigation will happen inside login()
    } catch (error) {
      console.error('Login failed', error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 bg-gradient-to-tr from-indigo-100 via-white to-indigo-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-all duration-500">
      
      <h1 className="text-4xl font-extrabold text-gray-800 dark:text-white mb-10 animate-fade-in">
        Welcome Back 👮‍♂️
      </h1>

      <form
        onSubmit={handleSubmit} // 🔥 Important fix here
        className="bg-white/30 dark:bg-gray-800/30 backdrop-blur-lg p-8 rounded-3xl shadow-2xl w-full max-w-md animate-slide-up space-y-6 transition-all duration-500"
      >
        
        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-5 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:focus:ring-indigo-500 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-5 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:focus:ring-indigo-500 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-xl transition-transform duration-300 transform hover:scale-105 shadow-md"
        >
          Login
        </button>

        <div className="text-center">
          <Link
            to="/forgot-password"
            className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline transition"
          >
            Forgot Password?
          </Link>
        </div>

      </form>
    </div>
  );
};

export default Login;
