import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SunIcon, MoonIcon } from '@heroicons/react/24/solid';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { logout, isAuthenticated } = useAuth(); // ⛔ user removed (was unused)
  const { theme, toggleTheme } = useTheme(); // ✅ Correct

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-md transition-all duration-500">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/dashboard" className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 hover:scale-105 transition-transform">
          🚔 Police AI
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center space-x-8">

          {isAuthenticated ? (
            <>
              <NavItem to="/dashboard" label="Dashboard" />
              <NavItem to="/cases" label="Cases" />
              <NavItem to="/upload-cases" label="Upload" />
              <NavItem to="/statistics" label="Statistics" />
              <NavItem to="/profile" label="Profile" />
              <button
                onClick={logout}
                className="text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-500 font-medium transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavItem to="/login" label="Login" />
              <NavItem to="/forgot-password" label="Forgot Password" />
            </>
          )}

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300"
          >
            {theme === 'light' ? (
              <MoonIcon className="h-6 w-6 text-gray-800" />
            ) : (
              <SunIcon className="h-6 w-6 text-yellow-400" />
            )}
          </button>

        </div>
      </nav>
    </header>
  );
};

// --- Small Helper for cleaner link rendering ---
import { useLocation } from 'react-router-dom'; // ✅ only imported here now
const NavItem = ({ to, label }: { to: string; label: string }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`text-gray-700 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 font-medium transition ${
        isActive ? 'underline underline-offset-4 font-bold' : ''
      }`}
    >
      {label}
    </Link>
  );
};

export default Navbar;
