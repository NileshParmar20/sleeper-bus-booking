import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  MapPin, Calendar as CalendarIcon, ArrowLeftRight, 
  Bus, Shield, Clock
} from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";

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
    navigate(`/booking/1?from=${from}&to=${to}&date=${format(date, 'yyyy-MM-dd')}`);
  };

  const swapRoute = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white font-sans">
      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        
        {/* Title Section */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            Book Your Journey
          </h1>
          <p className="text-gray-600 text-lg">
            Find and book sleeper buses across Gujarat and Maharashtra
          </p>
        </div>

        {/* Search Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-16">
          {/* From and To Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-15 mb-6">
            {/* From Field */}
            <div>
              <label className="flex items-center gap-2 text-red-600 font-semibold mb-3">
                <MapPin className="w-5 h-5" />
                From
              </label>
              <div className="relative">
                <select
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-700 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                >
                  <option value="">Select city</option>
                  {cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Swap Button (centered between fields) */}
            <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center" style={{top:"41%"}} >
              <button
                onClick={swapRoute}
                className="p-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors z-10"
                type="button"
              >
                <ArrowLeftRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* To Field */}
            <div>
              <label className="flex items-center gap-2 text-red-600 font-semibold mb-3">
                <MapPin className="w-5 h-5" />
                To
              </label>
              <div className="relative">
                <select
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-700 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                >
                  <option value="">Select city</option>
                  {cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Date Field */}
          <div className="mb-6">
            <label className="flex items-center gap-2 text-red-600 font-semibold mb-3">
              <CalendarIcon className="w-5 h-5" />
              Journey Date
            </label>
            <div className="relative">
              <input
                type="date"
                value={format(date, 'yyyy-MM-dd')}
                onChange={(e) => setDate(new Date(e.target.value))}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                placeholder="Pick a date"
              />
              <CalendarIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Search Button */}
          <button
            onClick={handleSearch}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-lg transition-colors text-lg shadow-md hover:shadow-lg active:scale-[0.98] transform"
          >
            Search Buses
          </button>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Premium Sleepers */}
          <div className="bg-white rounded-xl p-8 text-center shadow-sm hover:shadow-md transition-shadow">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bus className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Premium Sleepers</h3>
            <p className="text-gray-600">Comfortable sleeper buses with AC</p>
          </div>

          {/* AI Confirmation */}
          <div className="bg-white rounded-xl p-8 text-center shadow-sm hover:shadow-md transition-shadow">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">AI Confirmation</h3>
            <p className="text-gray-600">Smart predictions for bookings</p>
          </div>

          {/* 24/7 Support */}
          <div className="bg-white rounded-xl p-8 text-center shadow-sm hover:shadow-md transition-shadow">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">24/7 Support</h3>
            <p className="text-gray-600">Always here to help you</p>
          </div>
        </div>
      </div>
    </div>
  );
}
