import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Bus, ArrowRight, Filter, Loader2 } from "lucide-react";
import api from "../api/axios"; // Uses your configured axios instance
import { Card, Button, Badge } from "../components/ui";

export function Buses() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);

  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const date = searchParams.get("date");

  useEffect(() => {
    const fetchBuses = async () => {
      try {
        setLoading(true);
        // Fetches bus layout/data from your backend busRoutes.js
        const response = await api.get("/buses/layout"); 
        
        // Filter logic based on search params if your API doesn't filter server-side
        const availableBuses = Array.isArray(response.data) 
          ? response.data 
          : [response.data]; // Fallback if API returns a single layout
          
        setBuses(availableBuses);
      } catch (error) {
        console.error("Error fetching buses:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBuses();
  }, [from, to, date]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F9FC]">
        <Loader2 className="w-10 h-10 text-red-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F9FC] pb-10">
      {/* Header Info */}
      <div className="bg-red-600 text-white py-6 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-left">
            <p className="text-xs font-bold text-red-200 uppercase tracking-widest">Journey</p>
            <h2 className="text-xl font-bold flex items-center gap-2">
              {from} <ArrowRight className="w-4 h-4" /> {to}
            </h2>
          </div>
          <div className="bg-red-700 px-4 py-2 rounded-lg border border-red-500 text-center">
            <p className="text-xs text-red-200 font-bold uppercase">Date</p>
            <p className="font-bold">{date}</p>
          </div>
          <Button 
            variant="outline" 
            className="border-white text-white hover:bg-white hover:text-red-600 font-bold"
            onClick={() => navigate("/home")}
          >
            Modify Search
          </Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-gray-800">{buses.length} Buses Available</h3>
          <Button variant="ghost" className="text-red-600 flex items-center gap-2 font-bold">
            <Filter className="w-4 h-4" /> Filter
          </Button>
        </div>

        {/* Bus List fetched from DB */}
        <div className="space-y-4">
          {buses.length > 0 ? buses.map((bus) => (
            <Card key={bus.id || 1} className="p-0 overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow bg-white rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-4 items-center">
                
                <div className="p-6 border-b md:border-b-0 md:border-r border-gray-100 col-span-1">
                  <h4 className="font-bold text-lg text-gray-900">{bus.busName || "Sleeper Express"}</h4>
                  <p className="text-sm text-gray-500">A/C Sleeper (2+1)</p>
                  <div className="mt-3 flex items-center gap-2">
                    <Badge className="bg-green-100 text-green-700 border-none">★ 4.2</Badge>
                  </div>
                </div>

                <div className="p-6 flex justify-around items-center col-span-2">
                  <div className="text-center">
                    <p className="text-2xl font-black text-gray-900">21:00</p>
                    <p className="text-xs font-bold text-gray-400 uppercase">{from}</p>
                  </div>
                  <div className="flex flex-col items-center px-4">
                    <p className="text-xs text-gray-400 font-medium mb-1">8h 30m</p>
                    <div className="w-24 h-px bg-gray-200 relative">
                      <div className="absolute -top-1 left-0 w-2 h-2 rounded-full bg-gray-200"></div>
                      <div className="absolute -top-1 right-0 w-2 h-2 rounded-full bg-gray-200"></div>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-black text-gray-900">05:30</p>
                    <p className="text-xs font-bold text-gray-400 uppercase">{to}</p>
                  </div>
                </div>

                <div className="p-6 bg-gray-50 flex flex-col items-center justify-center gap-2">
                  <p className="text-xs text-gray-400 font-bold uppercase">Starts from</p>
                  <p className="text-2xl font-black text-red-600">₹1200</p>
                  <Button 
                    onClick={() => navigate(`/seat-selection/${bus.id || 1}?from=${from}&to=${to}&date=${date}`)}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold h-12"
                  >
                    View Seats
                  </Button>
                </div>
              </div>
            </Card>
          )) : (
            <div className="text-center py-20">
              <p className="text-gray-500 font-medium">No buses found for this route.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}