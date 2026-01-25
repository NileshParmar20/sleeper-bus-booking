import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { VerifyOTP } from "./pages/VerifyOTP";
import { SeatSelection } from "./pages/SeatSelection";
import { BookingSummary } from "./pages/BookingSummary";
import { MyBookings } from "./pages/MyBookings";
import { Profile } from "./pages/Profile";
import { Settings } from "./pages/Settings";
import { Toaster } from "sonner";
import { useContext } from "react";

// Protected Route wrapper
function ProtectedRoute({ children }) {
  const { user, loading } = useContext(AuthContext);
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}

// Public Route (redirect to home if already logged in)
function PublicRoute({ children }) {
  const { user, loading } = useContext(AuthContext);
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
  }
  
  if (user) {
    return <Navigate to="/home" replace />;
  }
  
  return children;
}

function AppRoutes() {
  const { user } = useContext(AuthContext);

  return (
    <>
      {user && <Navbar />}
      <Routes>
        {/* Public Access */}
        <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/verify-otp" element={<PublicRoute><VerifyOTP /></PublicRoute>} />
        
        {/* Protected Access */}
        <Route element={<ProtectedRoute />}>
          <Route path="/home" element={<Home />} />
          <Route path="/booking/:busId" element={<SeatSelection />} />
          <Route path="/summary" element={<BookingSummary />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        
        {/* Redirects */}
        <Route path="/bookings" element={<Navigate to="/my-bookings" replace />} />
        <Route path="/" element={<Navigate to={user ? "/home" : "/login"} replace />} />
        {/* Catch-all 404 redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
        <Toaster position="top-center" richColors />
      </Router>
    </AuthProvider>
  );
}

export default App;