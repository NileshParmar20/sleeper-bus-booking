import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios.js';
import { cn } from '../utils/cn.js'; // Using your utility for tailwind classes

const Login = () => {
  const [identifier, setIdentifier] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1); // 1: Send OTP, 2: Verify OTP
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Matches the sendOTP controller logic 
      await api.post('/auth/send-otp', { identifier });
      setStep(2);
    } catch (err) {
      alert(err.response?.data?.error || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Passes data to your AuthContext login function 
      await login(identifier, otp);
    } catch (err) {
      alert(err.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">
            {step === 1 ? 'Welcome to RedBus' : 'Verify Identity'}
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            {step === 1 
              ? 'Enter your email or phone to receive an OTP' 
              : `OTP sent to ${identifier}`}
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={step === 1 ? handleSendOTP : handleVerifyOTP}>
          <div className="rounded-md shadow-sm -space-y-px">
            {step === 1 ? (
              <input
                type="text"
                required
                className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm"
                placeholder="Email or Phone Number"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
              />
            ) : (
              <input
                type="text"
                required
                maxLength="6"
                className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 tracking-widest text-center focus:outline-none focus:ring-red-500 focus:border-red-500 text-xl font-bold"
                placeholder="000000"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            )}
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className={cn(
                "group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500",
                loading ? "bg-red-400" : "bg-red-600 hover:bg-red-700"
              )}
            >
              {loading ? 'Processing...' : step === 1 ? 'Send OTP' : 'Verify & Login'}
            </button>
          </div>
          
          {step === 2 && (
            <button 
              type="button"
              onClick={() => setStep(1)}
              className="w-full text-center text-sm text-red-600 hover:text-red-500"
            >
              Change email/phone
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

export default Login;