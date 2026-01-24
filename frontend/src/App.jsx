import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { VerifyOTP } from './pages/VerifyOTP';
import { Buses } from './pages/Buses'; // Your renamed search results page
import { SeatSelection } from './pages/SeatSelection';
import { BookingSummary } from './pages/BookingSummary';

// 1. DEFINE ProtectedRoute HERE
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

function App() {
  return (
    <Router>
      <Navbar />
      <div className="pt-0"> {/* Adjust padding if navbar is fixed */}
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/verify-otp" element={<VerifyOTP />} />

          {/* Protected Routes */}
          <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          
          {/* The search button in Home.jsx navigates here */}
          <Route path="/booking/:busId" element={<ProtectedRoute><Buses /></ProtectedRoute>} />
          
          <Route path="/seat-selection/:busId" element={<ProtectedRoute><SeatSelection /></ProtectedRoute>} />
          
          <Route path="/summary" element={<ProtectedRoute><BookingSummary /></ProtectedRoute>} />

          {/* Default Redirects */}
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;