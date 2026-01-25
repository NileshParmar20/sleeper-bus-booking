import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { ArrowLeft, Bus, Loader2 } from "lucide-react";
import { toast } from "sonner";

export function VerifyOTP() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  
  const contact = localStorage.getItem('temp_identifier');

  useEffect(() => {
    if (!contact) return navigate("/login");
    const timer = setInterval(() => {
      setResendTimer((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [contact, navigate]);

const handleVerify = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  try {
    // Call the backend API to verify OTP
    const response = await fetch('http://localhost:5000/api/auth/verify-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier: contact, otp })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Invalid OTP');
    }

    // data contains { token, user } from backend
    login(data.user, data.token); // Pass user object and JWT token
    
    // Clean up temporary storage
    localStorage.removeItem('temp_identifier');
    
    navigate("/home");
    toast.success("Login Successful!");
  } catch (err) {
    toast.error(err.message || "Invalid OTP");
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-red-50 to-gray-100 font-sans">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg border border-gray-200">
        <div className="p-6 text-center space-y-4 relative">
          <button onClick={() => navigate("/login")} className="absolute left-6 top-8 text-gray-400 hover:text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="mx-auto bg-red-600 text-white p-4 rounded-full w-16 h-16 flex items-center justify-center">
            <Bus className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight">Verify OTP</h2>
          <p className="text-sm text-gray-500">Enter the 6-digit code sent to <br/> <span className="font-semibold text-gray-900">{contact}</span></p>
        </div>

        <div className="p-6 space-y-6">
          <form onSubmit={handleVerify} className="space-y-6">
            <input
              type="text"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-center text-3xl font-bold tracking-[0.5em] focus:ring-2 focus:ring-red-500 outline-none"
              placeholder="000000"
            />

            <button
              type="submit"
              disabled={isLoading || otp.length !== 6}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-md transition-colors disabled:bg-red-400 flex items-center justify-center"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : "Verify & Login"}
            </button>

            <div className="text-center">
              {resendTimer === 0 ? (
                <button type="button" className="text-red-600 hover:text-red-700 font-medium">Resend OTP</button>
              ) : (
                <p className="text-sm text-gray-500">Resend OTP in <span className="font-medium text-gray-900">{resendTimer}s</span></p>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}