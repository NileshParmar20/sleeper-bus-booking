import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext'; // 
import Login from './pages/Login';
import Booking from './pages/Booking';
import Navbar from './components/Navbar';

// Optional: Component to protect routes that require authentication
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext); // 
  
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  
  return children;
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<Login />} />
          
          {/* Protected Route - requires login  */}
          <Route 
            path="/booking" 
            element={
              <ProtectedRoute>
                <Booking />
              </ProtectedRoute>
            } 
          />

          {/* Default Route */}
          <Route path="/" element={<Navigate to="/booking" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;