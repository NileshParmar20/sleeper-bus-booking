import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';
import { Navbar } from './components/Navbar';

// Page Imports
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { VerifyOTP } from './pages/VerifyOTP';
import { Buses } from './pages/Buses';
import { SeatSelection } from './pages/SeatSelection';
import { BookingSummary } from './pages/BookingSummary';
import  MyBookings  from './pages/MyBookings'; // New Page
import  Profile  from './pages/Profile';       // New Page
import  Settings  from './pages/Settings';     // New Page

/**
 * ProtectedRoute Component
 * Prevents unauthenticated users from accessing booking and profile pages.
 */
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F9FC]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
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
      <main className="min-h-screen">
        <Routes>
          {/* Authentication Flow */}
          <Route path="/login" element={<Login />} />
          <Route path="/verify-otp" element={<VerifyOTP />} />

          {/* Core Booking Flow (Protected) */}
          <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          
          {/* The search in Home.jsx navigates to this Buses page */}
          <Route path="/booking/:busId" element={<ProtectedRoute><Buses /></ProtectedRoute>} />
          
          {/* Detailed Seat and Passenger Flow */}
          <Route path="/seat-selection/:busId" element={<ProtectedRoute><SeatSelection /></ProtectedRoute>} />
          <Route path="/summary" element={<ProtectedRoute><BookingSummary /></ProtectedRoute>} />

          {/* User Management Flow */}
          <Route path="/bookings" element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

          {/* Global Redirects */}
          <Route path="/" element={<Navigate to="/login" replace />} />

        </Routes>
      </main>
    </Router>
  );
}

export default App;