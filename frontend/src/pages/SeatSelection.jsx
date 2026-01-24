import { useState, useEffect } from "react";
import { useSearchParams, useNavigate, useParams } from "react-router-dom";
import { Bus, ArrowLeft, Info, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { Button, Card, Badge, Tabs, TabsList, TabsTrigger } from "../components/ui";

export function SeatSelection() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { busId } = useParams();
  
  const from = searchParams.get("from");
  const to = searchParams.get("to");
  const date = searchParams.get("date");

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [activeDeck, setActiveDeck] = useState("lower");

  // Mock seat layout based on your backend structure
  const seatPrice = 1200;

  const toggleSeat = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      if (selectedSeats.length >= 6) {
        toast.error("You can select up to 6 seats");
        return;
      }
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const handleProceed = () => {
    if (selectedSeats.length === 0) {
      toast.error("Please select at least one seat");
      return;
    }
    navigate("/summary", { 
      state: { seats: selectedSeats, total: selectedSeats.length * seatPrice, from, to, date } 
    });
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] pb-32">
      {/* Header Info */}
      <div className="bg-red-600 text-white p-6 shadow-md">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 font-bold">
            <ArrowLeft className="w-5 h-5" /> Back
          </button>
          <div className="text-center">
            <h2 className="text-xl font-bold">{from} to {to}</h2>
            <p className="text-sm text-red-100">{date}</p>
          </div>
          <div className="w-10"></div> {/* Spacer */}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Seat Map Section */}
        <Card className="lg:col-span-2 p-6 border-none shadow-sm bg-white">
          <div className="flex justify-between items-center mb-8">
            <Tabs defaultValue="lower" onValueChange={setActiveDeck} className="w-full max-w-[400px]">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="lower">Lower Deck</TabsTrigger>
                <TabsTrigger value="upper">Upper Deck</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Bus Layout Container */}
          <div className="border-4 border-gray-100 rounded-3xl p-8 max-w-[300px] mx-auto relative">
            <div className="absolute top-4 right-4 text-gray-300">
              <Bus className="w-8 h-8 rotate-90" />
            </div>
            
            {/* Grid for Seats (Example 2x5 layout) */}
            <div className="grid grid-cols-2 gap-6 mt-12">
              {[...Array(10)].map((_, i) => {
                const seatId = `${activeDeck === 'lower' ? 'L' : 'U'}${i + 1}`;
                const isSelected = selectedSeats.includes(seatId);
                return (
                  <button
                    key={seatId}
                    onClick={() => toggleSeat(seatId)}
                    className={`h-20 w-full rounded-md border-2 transition-all flex items-center justify-center font-bold text-sm
                      ${isSelected 
                        ? "bg-red-600 border-red-600 text-white shadow-lg" 
                        : "bg-white border-gray-200 text-gray-400 hover:border-red-400"}`}
                  >
                    {seatId}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Legend */}
          <div className="mt-12 flex justify-center gap-8 text-xs font-bold text-gray-400 uppercase tracking-widest">
            <div className="flex items-center gap-2"><div className="w-4 h-4 bg-white border-2 border-gray-200 rounded"></div> Available</div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 bg-red-600 rounded shadow-sm"></div> Selected</div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 bg-gray-200 rounded"></div> Occupied</div>
          </div>
        </Card>

        {/* Price Summary Card */}
        <div className="space-y-6">
          <Card className="p-6 border-none shadow-sm bg-white">
            <h3 className="font-bold text-lg mb-4 text-gray-900">Fare Details</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-gray-500">
                <span>Base Fare</span>
                <span className="font-bold text-gray-900">₹{seatPrice} x {selectedSeats.length}</span>
              </div>
              <div className="border-t pt-3 flex justify-between text-xl font-extrabold text-red-600">
                <span>Total Amount</span>
                <span>₹{selectedSeats.length * seatPrice}</span>
              </div>
            </div>
            <Button 
              className="w-full mt-8 bg-red-600 hover:bg-red-700 text-white h-14 font-bold text-lg rounded-xl"
              onClick={handleProceed}
            >
              Confirm Selection
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}