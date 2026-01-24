import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { ArrowLeft, User, Sparkles, Loader2 } from "lucide-react";
import { toast } from "sonner";
// Point directly to the ui.jsx file in your components folder
import { Button, Card, CardContent, CardHeader, CardTitle, Input, Label } from "../components/ui.jsx";
export function BookingSummary() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { selectedSeats, busId, from, to, date } = state || {};

  const [passengers, setPassengers] = useState(
    selectedSeats?.map(seat => ({ 
      seatId: seat.id, 
      seatNumber: seat.seat_number,
      name: "", 
      age: "", 
      gender: "M" 
    })) || []
  );
  const [isProcessing, setIsProcessing] = useState(false);

  const calculateTotal = () => {
    return passengers.reduce((total, p) => {
      const seat = selectedSeats.find(s => s.id === p.seatId);
      const basePrice = seat?.base_price || 0;
      // Backend logic: 50% discount for children under 12
      return total + (p.age && parseInt(p.age) < 12 ? basePrice * 0.5 : basePrice);
    }, 0);
  };

  const handleConfirm = async () => {
    if (passengers.some(p => !p.name || !p.age)) {
      toast.error("Please fill all passenger details");
      return;
    }

    setIsProcessing(true);
    try {
      const response = await api.post("/bus/book", {
        busId,
        journeyDate: date,
        boardingId: 1, 
        droppingId: 4, 
        passengers: passengers.map(p => ({
          seatId: p.seatId,
          name: p.name,
          age: parseInt(p.age),
          gender: p.gender,
          mealId: 1 
        }))
      });

      toast.success(`Booked! PNR: ${response.data.pnr}`);
      navigate("/home");
    } catch (err) {
      toast.error(err.response?.data?.message || "Booking failed");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans pb-10">
      <header className="bg-card border-b p-4 flex items-center gap-4 sticky top-0 z-50">
        <button onClick={() => navigate(-1)} className="hover:text-primary">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="font-bold text-lg text-foreground">Passenger Details</h1>
      </header>

      <main className="max-w-2xl mx-auto p-4 space-y-4">
        {passengers.map((p, idx) => (
          <Card key={idx} className="border-none shadow-card overflow-hidden">
            <CardHeader className="bg-muted py-3 flex flex-row justify-between items-center">
              <CardTitle className="text-sm font-bold text-muted-foreground uppercase">Passenger {idx + 1}</CardTitle>
              <div className="bg-card px-2 py-1 rounded-md border text-xs font-bold">Seat {p.seatNumber}</div>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input
                  placeholder="Full Name"
                  value={p.name}
                  onChange={(e) => {
                    const newP = [...passengers];
                    newP[idx].name = e.target.value;
                    setPassengers(newP);
                  }}
                />
              </div>
              <div className="flex gap-4">
                <div className="w-1/2 space-y-2">
                  <Label>Age</Label>
                  <Input
                    placeholder="Age"
                    type="number"
                    value={p.age}
                    onChange={(e) => {
                      const newP = [...passengers];
                      newP[idx].age = e.target.value;
                      setPassengers(newP);
                    }}
                  />
                </div>
                <div className="w-1/2 space-y-2">
                  <Label>Gender</Label>
                  <select 
                    className="w-full h-11 px-3 border rounded-lg bg-background text-sm focus:ring-2 focus:ring-primary outline-none"
                    value={p.gender}
                    onChange={(e) => {
                      const newP = [...passengers];
                      newP[idx].gender = e.target.value;
                      setPassengers(newP);
                    }}
                  >
                    <option value="M">Male</option>
                    <option value="F">Female</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        <div className="bg-secondary/10 border border-secondary/20 p-4 rounded-xl flex gap-3">
          <Sparkles className="w-5 h-5 text-secondary shrink-0" />
          <p className="text-xs text-secondary-foreground font-medium">
            Our AI is predicting a high confirmation probability for your selected seats.
          </p>
        </div>

        <Button
          onClick={handleConfirm}
          disabled={isProcessing}
          className="w-full h-14 text-lg font-bold"
        >
          {isProcessing ? <Loader2 className="animate-spin" /> : `PAY ₹${calculateTotal()}`}
        </Button>
      </main>
    </div>
  );
}