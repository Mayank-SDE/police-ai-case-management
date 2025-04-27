import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext'; // ✅ Import ThemeProvider properly
import PrivateRoute from './routes/PrivateRoute';

import Navbar from './components/Navbar';
// import Loader from './components/Loader';  // Optional if you want loading spinner globally
import ErrorPage from './components/ErrorPage';

// Screens
import Login from './screens/Login';
import ForgotPassword from './screens/ForgotPassword';
import Dashboard from './screens/Dashboard';
import UploadCases from './screens/UploadCases';
import AllCases from './screens/AllCases';
import CaseDetail from './screens/CaseDetail';
import Statistics from './screens/Statistics';
import Profile from './screens/Profile';

function App() {
  return (
    <Router>
      <AuthProvider>
        <ThemeProvider> {/* 🌑 Light/Dark Theme Support */}
          <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-500">
            <Navbar />

            {/* Routes */}
            <Routes>

              {/* Public Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />

              {/* Private Routes */}
              <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
              <Route path="/upload-cases" element={<PrivateRoute><UploadCases /></PrivateRoute>} />
              <Route path="/cases" element={<PrivateRoute><AllCases /></PrivateRoute>} />
              <Route path="/cases/:id" element={<PrivateRoute><CaseDetail /></PrivateRoute>} />
              <Route path="/statistics" element={<PrivateRoute><Statistics /></PrivateRoute>} />
              <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />

              {/* Fallback Error */}
              <Route path="*" element={<ErrorPage />} />

            </Routes>
          </div>
        </ThemeProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
