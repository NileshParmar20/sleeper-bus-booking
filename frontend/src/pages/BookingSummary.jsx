import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { User, Utensils, CreditCard, ArrowLeft, Trash2 } from "lucide-react";
import { toast } from "sonner";
import api from "../api/axios"; // Uses your existing axios instance
import { Button, Card } from "../components/ui";

export function BookingSummary() {
  const location = useLocation();
  const navigate = useNavigate();
  const { seats, total, from, to, date } = location.state || { seats: [] };

  const [passengers, setPassengers] = useState(
    seats.map(seat => ({ seatNumber: seat, name: "", age: "", gender: "Male" }))
  );
  const [meals, setMeals] = useState([]);
  const [selectedMeals, setSelectedMeals] = useState({}); // { seatNumber: mealId }
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch meals from your backend (mealController.js)
  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const res = await api.get("/meals");
        setMeals(res.data);
      } catch (err) {
        console.error("Failed to fetch meals");
      }
    };
    fetchMeals();
  }, []);

  const handlePassengerChange = (index, field, value) => {
    const updated = [...passengers];
    updated[index][field] = value;
    setPassengers(updated);
  };

  const handleConfirmBooking = async () => {
    // Validation
    if (passengers.some(p => !p.name || !p.age)) {
      toast.error("Please fill all passenger details");
      return;
    }

    setIsSubmitting(true);
    try {
      // Logic aligns with your bookingController.js
      const bookingData = {
        busId: 1, 
        date,
        seats: passengers.map(p => ({
          seatNumber: p.seatNumber,
          passengerName: p.name,
          age: p.age,
          gender: p.gender,
          mealId: selectedMeals[p.seatNumber] || null
        })),
        totalAmount: total
      };

      await api.post("/bookings", bookingData);
      toast.success("Booking confirmed!");
      navigate("/home");
    } catch (err) {
      toast.error(err.response?.data?.error || "Booking failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (seats.length === 0) return <div className="p-10 text-center">No seats selected.</div>;

  return (
    <div className="min-h-screen bg-[#F7F9FC] pb-20">
      <div className="bg-red-600 text-white p-6 shadow-md mb-8">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <button onClick={() => navigate(-1)}><ArrowLeft /></button>
          <h1 className="text-xl font-bold">Passenger & Meal Details</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {passengers.map((p, i) => (
            <Card key={p.seatNumber} className="p-6 border-none shadow-sm bg-white">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-red-600">Seat {p.seatNumber}</h3>
                <Badge variant="outline">Passenger {i + 1}</Badge>
              </div>

              {/* Passenger Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <input
                  placeholder="Full Name"
                  className="border-b-2 py-2 outline-none focus:border-red-600"
                  value={p.name}
                  onChange={(e) => handlePassengerChange(i, "name", e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Age"
                  className="border-b-2 py-2 outline-none focus:border-red-600"
                  value={p.age}
                  onChange={(e) => handlePassengerChange(i, "age", e.target.value)}
                />
                <select 
                  className="border-b-2 py-2 outline-none"
                  value={p.gender}
                  onChange={(e) => handlePassengerChange(i, "gender", e.target.value)}
                >
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>

              {/* Meal Selection (Matches mealController.js) */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-400 uppercase flex items-center gap-2">
                  <Utensils className="w-3 h-3" /> Select Meal (Optional)
                </label>
                <div className="flex flex-wrap gap-2">
                  {meals.map(meal => (
                    <button
                      key={meal.id}
                      onClick={() => setSelectedMeals({...selectedMeals, [p.seatNumber]: meal.id})}
                      className={`px-3 py-2 rounded-full text-xs font-medium border transition-all ${
                        selectedMeals[p.seatNumber] === meal.id 
                        ? "bg-red-600 border-red-600 text-white" 
                        : "bg-gray-50 border-gray-200 text-gray-600"
                      }`}
                    >
                      {meal.name} (+₹{meal.price})
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Final Payment Summary */}
        <div className="space-y-6">
          <Card className="p-6 border-none shadow-lg bg-white sticky top-24">
            <h3 className="font-bold text-lg mb-4">Fare Summary</h3>
            <div className="space-y-2 text-sm border-b pb-4 mb-4">
              <div className="flex justify-between">
                <span className="text-gray-500">Tickets ({seats.length})</span>
                <span>₹{total}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Route</span>
                <span className="text-right">{from} → {to}</span>
              </div>
            </div>
            <div className="flex justify-between text-xl font-black text-red-600 mb-6">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
            <Button 
              className="w-full h-14 bg-red-600 hover:bg-red-700 text-white font-bold"
              onClick={handleConfirmBooking}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Processing..." : "PAY & CONFIRM"}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}