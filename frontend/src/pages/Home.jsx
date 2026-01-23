import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bus, Calendar as CalendarIcon, MapPin, Search, UserCircle, LogOut } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner"; // Using sonner as per your Figma design

const cities = ["Ahmedabad", "Surat", "Vapi", "Mumbai"];

export function Home() {
  const navigate = useNavigate();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState(new Date());

  const handleSearch = () => {
    if (!from || !to || !date) {
      toast.error("Please fill in all fields");
      return;
    }
    if (from === to) {
      toast.error("Source and destination cannot be the same");
      return;
    }

    // Redirecting to the booking page with the first available bus (ID 1)
    // Matches your backend route: GET /api/bus/layout
    navigate(`/booking/1?from=${from}&to=${to}&date=${format(date, 'yyyy-MM-dd')}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Red Header Section matching Figma */}
      <div className="bg-red-600 pt-16 pb-32 px-4 relative">
        <div className="max-w-4xl mx-auto text-center text-white mb-12">
          <h1 className="text-4xl font-bold mb-4 tracking-tight leading-tight">
            India's No. 1 Bus Ticket Booking Site
          </h1>
          <p className="text-red-100 opacity-90 text-lg">
            Find the best sleeper buses for your journey
          </p>
        </div>

        {/* Search Bar Card - The "Popup" style from Design */}
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-2xl p-4 md:p-6 mt-[-60px] border border-gray-100 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-0 items-center divide-y md:divide-y-0 md:divide-x divide-gray-100">
            
            {/* FROM Selection */}
            <div className="p-4 space-y-2">
              <label className="text-xs font-bold text-gray-400 flex items-center gap-2 tracking-widest">
                <MapPin className="w-4 h-4 text-red-600" /> FROM
              </label>
              <select 
                value={from} 
                onChange={(e) => setFrom(e.target.value)}
                className="w-full text-lg font-semibold bg-transparent border-none focus:ring-0 outline-none cursor-pointer appearance-none"
              >
                <option value="">Select Source</option>
                {cities.map(city => <option key={city} value={city}>{city}</option>)}
              </select>
            </div>

            {/* TO Selection */}
            <div className="p-4 space-y-2">
              <label className="text-xs font-bold text-gray-400 flex items-center gap-2 tracking-widest">
                <MapPin className="w-4 h-4 text-red-600" /> TO
              </label>
              <select 
                value={to} 
                onChange={(e) => setTo(e.target.value)}
                className="w-full text-lg font-semibold bg-transparent border-none focus:ring-0 outline-none cursor-pointer appearance-none"
              >
                <option value="">Select Destination</option>
                {cities.map(city => <option key={city} value={city}>{city}</option>)}
              </select>
            </div>

            {/* DATE Selection */}
            <div className="p-4 space-y-2">
              <label className="text-xs font-bold text-gray-400 flex items-center gap-2 tracking-widest">
                <CalendarIcon className="w-4 h-4 text-red-600" /> DATE
              </label>
              <input 
                type="date" 
                value={format(date, 'yyyy-MM-dd')}
                onChange={(e) => setDate(new Date(e.target.value))}
                className="w-full text-lg font-semibold bg-transparent border-none focus:ring-0 outline-none cursor-pointer"
              />
            </div>

            {/* SEARCH Button */}
            <div className="p-4">
              <button 
                onClick={handleSearch}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-red-200 transition-all active:scale-95 group"
              >
                <Search className="w-5 h-5 group-hover:scale-110 transition-transform" /> 
                SEARCH BUSES
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges matching Design */}
      <div className="max-w-6xl mx-auto px-4 py-24 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="bg-red-50 text-red-600 p-4 rounded-full w-14 h-14 mx-auto mb-6 flex items-center justify-center">
            <Bus className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-xl mb-2 text-gray-900">40+ Premium Buses</h3>
          <p className="text-sm text-gray-500">Comfortable sleeper buses with AC and modern amenities</p>
        </div>
        
        <div className="text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="bg-red-50 text-red-600 p-4 rounded-full w-14 h-14 mx-auto mb-6 flex items-center justify-center">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-xl mb-2 text-gray-900">AI Confirmation</h3>
          <p className="text-sm text-gray-500">Smart confirmation probability for your waiting list tickets</p>
        </div>

        <div className="text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="bg-red-50 text-red-600 p-4 rounded-full w-14 h-14 mx-auto mb-6 flex items-center justify-center">
            <MapPin className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-xl mb-2 text-gray-900">Live Tracking</h3>
          <p className="text-sm text-gray-500">Know where your bus is with real-time GPS tracking</p>
        </div>
      </div>
    </div>
  );
}