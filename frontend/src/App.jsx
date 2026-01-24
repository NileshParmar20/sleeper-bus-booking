import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './pages/Home';
import  Login  from './pages/Login'; // Changed to match named export
import { VerifyOTP } from './pages/VerifyOTP';
import { AuthContext } from './context/AuthContext';

// Optional: Component to protect routes that require authentication
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return null;
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        {/* <Route path="/booking/:busId" element={<ProtectedRoute><SeatSelection /></ProtectedRoute>} /> */}
        {/* <Route path="/summary" element={<ProtectedRoute><BookingSummary /></ProtectedRoute>} /> */}
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;