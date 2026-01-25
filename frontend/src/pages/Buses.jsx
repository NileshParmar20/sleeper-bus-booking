import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Filter, Loader2, Bus, Wifi, Plug, Droplet } from "lucide-react";
import api from "../api/axios";
import { Card, Button, Badge } from "../components/ui";

export function Buses() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);

  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const date = searchParams.get("date");

 // src/pages/Buses.jsx
// src/pages/Buses.jsx
useEffect(() => {
  const fetchBuses = async () => {
    try {
      const res = await api.get("/bus/layout");
    
    
      
      // If the new optimized controller is used:
      if (res.data.bus) {
        setBuses([res.data.bus]); 
      } else {
        // Fallback for old array structure: only take the first seat's bus info
        const data = Array.isArray(res.data) ? res.data : [res.data];
        setBuses([data[0]]); 
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  fetchBuses();
}, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-4">
          <ArrowLeft
            className="cursor-pointer"
            onClick={() => navigate(-1)}
          />
          <div>
            <h2 className="text-lg font-semibold">
              {from} → {to}
            </h2>
            <p className="text-sm text-gray-500">{date}</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-6">
        {/* Result header */}
        <div className="flex justify-between items-center mb-4">
          <p className="text-gray-700">
            <span className="font-semibold">{buses.length}</span> buses found
          </p>
        
        </div>

        {/* Bus cards */}
        <div className="space-y-4">
          {buses.map((bus) => (
            <Card
              key={bus.id}
              className="p-6 rounded-xl"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                
                {/* Bus info */}
                <div>
                  <h3 className="font-semibold text-lg">
                    {bus.busName || "Gujarat Travels"}
                  </h3>
                  <p className="text-sm text-gray-500">Sleeper AC</p>
                  <p className="text-xs text-gray-400">{bus.busNumber}</p>

                  <div className="flex gap-2 mt-3 flex-wrap">
                    <Badge variant="outline">AC</Badge>
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Wifi className="w-3 h-3" /> WiFi
                    </Badge>
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Plug className="w-3 h-3" /> Charging
                    </Badge>
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Droplet className="w-3 h-3" /> Water
                    </Badge>
                  </div>
                </div>

                {/* Time */}
                <div className="md:col-span-2 flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold">22:30</p>
                    <p className="text-sm text-gray-500">{from}</p>
                  </div>

                  <div className="flex flex-col items-center px-6">
                    <p className="text-xs text-gray-400 mb-1">8h 0m</p>
                    <div className="w-24 h-px bg-gray-300 relative">
                      <span className="absolute -top-1 left-0 w-2 h-2 bg-gray-400 rounded-full" />
                      <span className="absolute -top-1 right-0 w-2 h-2 bg-gray-400 rounded-full" />
                    </div>
                  </div>

                  <div>
                    <p className="text-2xl font-bold">06:30</p>
                    <p className="text-sm text-gray-500">{to}</p>
                  </div>
                </div>

                {/* Price */}
                <div className="text-right">
                  <p className="text-sm text-gray-500">Starting from</p>
                  <p className="text-2xl font-bold">₹{bus.price || 1200}</p>
                  <p className="text-xs text-orange-600 mb-2">
                    {bus.seatsLeft || 15} seats left
                  </p>
                  <Button
                    className="bg-red-600 hover:bg-red-700 text-white"
                    onClick={() =>
                      navigate(`/seat-selection/${bus.id}?from=${from}&to=${to}&date=${date}`)
                    }
                  >
                    Select Seats
                  </Button>
                </div>

              </div>
            </Card>
          ))}

          {buses.length === 0 && (
            <div className="text-center py-20 bg-white rounded-xl">
              <Bus className="mx-auto mb-4 text-gray-300" size={48} />
              <p className="text-gray-500">No buses found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
