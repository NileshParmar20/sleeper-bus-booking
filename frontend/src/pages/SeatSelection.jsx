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

  const [seats, setSeats] = useState([]); 
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [activeDeck, setActiveDeck] = useState("lower");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLayout = async () => {
      try {
        setLoading(true);
        // Ensure busId is passed as a number or fallback to 1 as expected by seatController.js
        const busId = busIdParam || 1;
        
        const response = await axios.get(`/bus/layout`, {
          params: { date, busId }
        });
        
        // Ensure we handle the array correctly from pool.query result
        setSeats(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        console.error("Layout Fetch Error:", error);
        toast.error("Failed to load bus layout");
        setSeats([]);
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
    navigate("/summary", { 
      state: { 
        seats: selectedSeats, 
        busId: busIdParam || 1,
        from, 
        to, 
        date 
      } 
    });
  };

  // MAPPING FIX: Use 'seat_type' to filter lower/upper decks
  const filteredSeats = seats.filter(s => s.seat_type?.toLowerCase() === activeDeck);

  const totalAmount = selectedSeats.reduce((sum, s) => sum + parseFloat(s.base_price), 0);

  if (loading) return <div className="p-10 text-center text-gray-500">Loading seat map...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate(-1)} 
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <div>
              <h1 className="text-lg font-semibold text-gray-900">Select Seats</h1>
              <p className="text-sm text-gray-500">{from} to {to} • {date}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <Card className="bg-white shadow-sm border border-gray-200 p-8">
          <div className="mb-8">
            <div className="flex gap-2">
              <button
                onClick={() => setActiveDeck("lower")}
                className={`flex-1 py-3 px-6 rounded-lg font-medium text-sm transition-all ${
                  activeDeck === "lower"
                    ? "bg-white text-gray-900 shadow-sm border border-gray-300"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Lower Deck
              </button>
              <button
                onClick={() => setActiveDeck("upper")}
                className={`flex-1 py-3 px-6 rounded-lg font-medium text-sm transition-all ${
                  activeDeck === "upper"
                    ? "bg-white text-gray-900 shadow-sm border border-gray-300"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Upper Deck
              </button>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8">
            <div className="flex justify-center mb-8">
              <div className="bg-gray-800 text-white px-6 py-2 rounded-lg text-sm font-medium">
                Driver
              </div>
            </div>

            <div className="max-w-xs mx-auto">
              {filteredSeats.length === 0 ? (
                <div className="text-center py-10 text-gray-400">
                  No seats available for the {activeDeck} deck.
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                  {filteredSeats.map((seat) => {
                    const isSelected = selectedSeats.find(s => s.id === seat.id);
                    const isBooked = !seat.isAvailable;
                    
                    return (
                      <button
                        key={seat.id}
                        onClick={() => toggleSeat(seat)}
                        disabled={isBooked}
                        className={`h-12 w-full rounded-lg font-medium text-sm transition-all ${
                          isBooked
                            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                            : isSelected
                            ? "bg-red-600 text-white shadow-md hover:bg-red-700"
                            : "bg-white text-gray-700 border border-gray-300 hover:border-gray-400 hover:shadow-sm"
                        }`}
                      >
                        {seat.seat_number}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-white border-2 border-gray-300 rounded"></div>
              <span className="text-sm text-gray-600">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-600 rounded"></div>
              <span className="text-sm text-gray-600">Selected</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gray-300 rounded"></div>
              <span className="text-sm text-gray-600">Booked</span>
            </div>
          </div>

          {selectedSeats.length > 0 && (
            <div className="mt-8 pt-6 border-t">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-600">
                    {selectedSeats.length} seat{selectedSeats.length > 1 ? 's' : ''} selected
                  </p>
                  <p className="text-lg font-semibold text-gray-900">
                    ₹{totalAmount.toFixed(2)}
                  </p>
                </div>
                <button 
                  className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
                  onClick={handleProceed}
                >
                  Continue
                </button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}