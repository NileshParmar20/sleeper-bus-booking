import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { VerifyOTP } from './pages/VerifyOTP';
import { SeatSelection } from './pages/SeatSelection';
import { BookingSummary } from './pages/BookingSummary';
import { AuthContext } from './context/AuthContext';
import { useContext } from 'react';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  
  if (loading) return null; // Wait for auth state to initialize
  
  // If no user exists, force redirect to /login
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />

        {/* Protected Routes */}
        <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/booking/:busId" element={<ProtectedRoute><SeatSelection /></ProtectedRoute>} />
        <Route path="/summary" element={<ProtectedRoute><BookingSummary /></ProtectedRoute>} />

        {/* Default Landing Logic */}
        <Route path="/" element={<Navigate to="/home" replace />} />
      </Routes>
    </Router>
  );
}

export default App;