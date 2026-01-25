import { useState, useEffect } from "react";
import { useSearchParams, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { Button, Card, Tabs, TabsList, TabsTrigger } from "../components/ui";
import axios from "../api/axios";

export function SeatSelection() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { busId: busIdParam } = useParams();
  
  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const date = searchParams.get("date");

  const [busInfo, setBusInfo] = useState(null);
  const [seats, setSeats] = useState([]); 
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [activeDeck, setActiveDeck] = useState("lower");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLayout = async () => {
      try {
        setLoading(true);
        const busId = busIdParam || 1;
        const response = await axios.get(`/bus/layout`, {
          params: { date, busId }
        });
        
        if (response.data && response.data.seats) {
          setSeats(response.data.seats);
          setBusInfo(response.data.bus);
        }
      } catch (error) {
        toast.error("Failed to load bus layout");
      } finally {
        setLoading(false);
      }
    };
    if (date) fetchLayout();
  }, [date, busIdParam]);

  const toggleSeat = (seat) => {
    if (!seat.isAvailable) {
      toast.error("This seat is already booked");
      return;
    }
    if (selectedSeats.find(s => s.id === seat.id)) {
      setSelectedSeats(selectedSeats.filter(s => s.id !== seat.id));
    } else {
      if (selectedSeats.length >= 6) {
        toast.error("You can select up to 6 seats");
        return;
      }
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const handleProceed = () => {
    if (selectedSeats.length === 0) {
      toast.error("Please select at least one seat");
      return;
    }
    // Pass the full seat objects (including id and base_price) to the summary page
    navigate("/summary", { 
      state: { 
        selectedSeats, 
        busId: busIdParam || 1,
        from, to, date,
        boardingId: searchParams.get("boardingId"),
        droppingId: searchParams.get("droppingId")
      } 
    });
  };

  const filteredSeats = seats.filter(s => s.seat_type?.toLowerCase() === activeDeck);
  const totalBaseAmount = selectedSeats.reduce((sum, s) => sum + parseFloat(s.base_price), 0);

  if (loading) return <div className="p-10 text-center">Loading seat map...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <div>
              <h1 className="text-lg font-semibold text-gray-900">Select Seats</h1>
              <p className="text-sm text-gray-500">{busInfo?.bus_number || 'Sleeper Bus'} • {from} to {to}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <Card className="bg-white shadow-sm border border-gray-200 p-8">
          <div className="mb-8 flex gap-2">
            <button onClick={() => setActiveDeck("lower")} className={`flex-1 py-3 px-6 rounded-lg font-medium text-sm transition-all ${activeDeck === "lower" ? "bg-white text-gray-900 shadow-sm border border-gray-300" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>Lower Deck</button>
            <button onClick={() => setActiveDeck("upper")} className={`flex-1 py-3 px-6 rounded-lg font-medium text-sm transition-all ${activeDeck === "upper" ? "bg-white text-gray-900 shadow-sm border border-gray-300" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>Upper Deck</button>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8">
            <div className="flex justify-center mb-8"><div className="bg-gray-800 text-white px-6 py-2 rounded-lg text-sm font-medium">Driver</div></div>
            <div className="max-w-xs mx-auto">
              <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                {filteredSeats.map((seat) => {
                  const isSelected = selectedSeats.find(s => s.id === seat.id);
                  const isBooked = !seat.isAvailable;
                  return (
                    <button key={seat.id} onClick={() => toggleSeat(seat)} disabled={isBooked} className={`h-12 w-full rounded-lg font-medium text-sm transition-all ${isBooked ? "bg-gray-300 text-gray-500 cursor-not-allowed" : isSelected ? "bg-red-600 text-white shadow-md hover:bg-red-700" : "bg-white text-gray-700 border border-gray-300 hover:border-gray-400 hover:shadow-sm"}`}>
                      {seat.seat_number}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {selectedSeats.length > 0 && (
            <div className="mt-8 pt-6 border-t flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{selectedSeats.length} seat(s) selected</p>
                <p className="text-lg font-semibold text-gray-900">Est. ₹{totalBaseAmount.toFixed(2)}</p>
              </div>
              <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-medium" onClick={handleProceed}>Continue</button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}