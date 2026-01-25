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
  
  // Set minimum date to today
  const today = format(new Date(), 'yyyy-MM-dd');
  const [date, setDate] = useState(today);

  const handleSearch = () => {
    if (!from || !to || !date) {
      toast.error("Please fill in all fields");
      return;
    }
    if (from === to) {
      toast.error("Source and destination cannot be the same");
      return;
    }
    
    // Validate date is not in the past
    const selectedDate = new Date(date);
    const todayDate = new Date(today);
    if (selectedDate < todayDate) {
      toast.error("Please select a future date");
      return;
    }
    
    navigate(`/booking/1?from=${from}&to=${to}&date=${date}`);
  };

  const swapRoute = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white">
      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        
        {/* Title Section */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-3">
            Book Your Journey
          </h1>
          <p className="text-gray-600 text-base md:text-lg">
            Find and book sleeper buses across Gujarat and Maharashtra
          </p>
        </div>

        {/* Search Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-12 md:mb-16">
          <div className="space-y-6">
            {/* From and To Row */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-end">
              {/* From Field */}
              <div>
                <label className="flex items-center gap-2 text-red-600 font-semibold mb-3 text-sm">
                  <MapPin className="w-4 h-4" />
                  From
                </label>
                <div className="relative">
                  <select
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-700 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all text-sm md:text-base"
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

              {/* Swap Button */}
              <div className="hidden md:flex items-center justify-center pb-3">
                <button
                  onClick={swapRoute}
                  className="p-3 hover:bg-red-50 rounded-full transition-colors group"
                  title="Swap cities"
                >
                  <ArrowLeftRight className="w-5 h-5 text-red-600 group-hover:rotate-180 transition-transform duration-300" />
                </button>
              </div>

              {/* To Field */}
              <div>
                <label className="flex items-center gap-2 text-red-600 font-semibold mb-3 text-sm">
                  <MapPin className="w-4 h-4" />
                  To
                </label>
                <div className="relative">
                  <select
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-700 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all text-sm md:text-base"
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

            {/* Mobile Swap Button */}
            <div className="md:hidden flex justify-center -my-2">
              <button
                onClick={swapRoute}
                className="p-2 hover:bg-red-50 rounded-full transition-colors group"
                title="Swap cities"
              >
                <ArrowLeftRight className="w-5 h-5 text-red-600 group-hover:rotate-180 transition-transform duration-300" />
              </button>
            </div>

            {/* Date Field */}
            <div>
              <label className="flex items-center gap-2 text-red-600 font-semibold mb-3 text-sm">
                <CalendarIcon className="w-4 h-4" />
                Journey Date
              </label>
              <input
                type="date"
                value={date}
                min={today}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all cursor-pointer text-sm md:text-base"
              />
            </div>

            {/* Search Button */}
            <button
              onClick={handleSearch}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-4 rounded-lg transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg text-base md:text-lg"
            >
              <Bus className="w-5 h-5" />
              Search Buses
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2 text-lg">Safe & Secure</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Your safety is our priority with verified operators and secure payments
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Bus className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2 text-lg">Wide Network</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Covering major cities across Gujarat and Maharashtra
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2 text-lg">24/7 Support</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Round-the-clock customer service for a smooth journey
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}