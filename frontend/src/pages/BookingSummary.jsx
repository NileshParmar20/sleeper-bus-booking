import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ShieldCheck, User, Utensils } from "lucide-react";
import { toast } from "sonner";
import { Button, Card, Input } from "../components/ui";
// CRITICAL: Import the custom api instance that attaches the JWT token
import api from "../api/axios";

export function BookingSummary() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const { 
    selectedSeats = [], from = "", to = "", date = "", 
    busId = 1, boardingId, droppingId 
  } = location.state || {};

  const [passengers, setPassengers] = useState(
    selectedSeats.map((seat) => ({
      seatId: seat.id,
      seatNumber: seat.seat_number,
      name: "",
      age: "",
      gender: "",
      basePrice: seat.base_price
    }))
  );

  const [meals, setMeals] = useState([]);
  const [mealPreferences, setMealPreferences] = useState({});
  const [loading, setLoading] = useState(false);

  // Use the authenticated 'api' instance to fetch meals
  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const response = await api.get("/bus/meals");
        setMeals(response.data);
      } catch (error) {
        console.error("Meal fetch error:", error);
      }
    };
    fetchMeals();
  }, []);

  const handlePassengerChange = (index, field, value) => {
    const updated = [...passengers];
    updated[index][field] = value;
    setPassengers(updated);
  };

  const handleMealChange = (seatId, value) => {
    setMealPreferences({ ...mealPreferences, [seatId]: value });
  };

  const calculateTotal = () => {
    return passengers.reduce((total, p) => {
      let fare = parseFloat(p.basePrice);
      // Backend Logic: 50% discount for children under 12
      if (p.age && parseInt(p.age) < 12) fare *= 0.5;
      
      const selectedMeal = meals.find(m => m.id === parseInt(mealPreferences[p.seatId]));
      const mealPrice = selectedMeal ? parseFloat(selectedMeal.price) : 0;
      
      return total + fare + mealPrice;
    }, 0);
  };

  const handleConfirmBooking = async () => {
    const allFilled = passengers.every(p => p.name && p.age && p.gender);
    if (!allFilled) {
      toast.error("Please fill all passenger details");
      return;
    }

    setLoading(true);
    try {
      // Data payload mapping for bookingController.js
      const bookingPayload = {
        busId,
        journeyDate: date,
        boardingId: parseInt(boardingId) || 1, 
        droppingId: parseInt(droppingId) || 4,
        passengers: passengers.map(p => ({
          seatId: p.seatId,
          name: p.name,
          age: parseInt(p.age),
          gender: p.gender === "male" ? "M" : p.gender === "female" ? "F" : "O",
          mealId: mealPreferences[p.seatId] || null
        }))
      };

      // api instance automatically adds 'Authorization: Bearer <token>'
      await api.post("/bus/book", bookingPayload);
      
      toast.success("Booking Successful!");
      navigate("/my-bookings"); // Direct flow after successful booking
    } catch (error) {
      // Handling the 403 specifically to prevent the redirect loop
      if (error.response?.status === 403 || error.response?.status === 401) {
        toast.error("Session invalid or expired. Redirecting to login...");
        localStorage.removeItem('token'); // Clear corrupted/expired token
        navigate("/login");
      } else {
        toast.error(error.response?.data?.error || "Booking failed");
      }
    } finally {
      setLoading(false);
    }
  };

  const currentTotal = calculateTotal();

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-lg">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">Booking Summary</h1>
            <p className="text-sm text-gray-500">Complete your booking</p>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        <Card className="bg-gradient-to-br from-red-50 to-white border border-red-100 p-6">
          <div className="flex items-start gap-4">
            <div className="relative flex-shrink-0">
              <svg className="w-20 h-20 transform -rotate-90">
                <circle cx="40" cy="40" r="32" stroke="#fee2e2" strokeWidth="8" fill="none" />
                <circle cx="40" cy="40" r="32" stroke="#dc2626" strokeWidth="8" fill="none"
                  strokeDasharray={`${2 * Math.PI * 32 * (95 / 100)} ${2 * Math.PI * 32}`}
                  strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-red-600">95%</span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="w-4 h-4 text-red-600" />
                <span className="text-sm font-semibold text-red-600">Smart Confirmation Index®</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">AI Prediction</h3>
              <p className="text-sm text-gray-600">High probability of confirmation based on real-time bus availability.</p>
            </div>
          </div>
        </Card>

        {/* Journey Details */}
        <Card className="bg-white border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-4 font-bold tracking-tight">Journey Details</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span>Route</span><span className="font-semibold">{from} → {to}</span></div>
            <div className="flex justify-between"><span>Date</span><span className="font-semibold">{date}</span></div>
            <div className="flex justify-between"><span>Seats</span><span className="font-semibold">{selectedSeats.map(s => s.seat_number).join(", ")}</span></div>
          </div>
        </Card>

        {/* Passenger Details */}
        <Card className="bg-white border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2"><User className="w-5 h-5" /> Passenger Details</h2>
          <div className="space-y-6">
            {passengers.map((passenger, index) => (
              <div key={index} className="space-y-3 border-b pb-4 last:border-0 last:pb-0">
                <h3 className="text-sm font-bold text-gray-700">Passenger {index + 1} (Seat {passenger.seatNumber}):</h3>
                <div className="space-y-3">
                  <Input placeholder="Full Name" value={passenger.name} onChange={(e) => handlePassengerChange(index, "name", e.target.value)} className="w-full bg-gray-50 border-gray-200" />
                  <div className="grid grid-cols-2 gap-3">
                    <Input placeholder="Age" type="number" value={passenger.age} onChange={(e) => handlePassengerChange(index, "age", e.target.value)} className="bg-gray-50 border-gray-200" />
                    <select value={passenger.gender} onChange={(e) => handlePassengerChange(index, "gender", e.target.value)} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm">
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Meal Preferences */}
        <Card className="bg-white border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2"><Utensils className="w-5 h-5" /> Meal Preferences</h2>
          <div className="space-y-3">
            {passengers.map((p) => (
              <div key={p.seatId} className="flex items-center justify-between">
                <span className="text-sm text-gray-600 font-medium">Seat {p.seatNumber}:</span>
                <select value={mealPreferences[p.seatId] || ""} onChange={(e) => handleMealChange(p.seatId, e.target.value)} className="w-48 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm">
                  <option value="">No Meal</option>
                  {meals.map(meal => (
                    <option key={meal.id} value={meal.id}>{meal.name} (+₹{meal.price})</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-white border border-gray-200 p-6">
          <div className="flex justify-between items-center text-2xl font-bold text-red-600">
            <span className="text-gray-900 text-lg font-normal">Total Amount</span>
            <span>₹{currentTotal.toFixed(2)}</span>
          </div>
        </Card>

        <Button onClick={handleConfirmBooking} disabled={loading} className="w-full bg-red-600 hover:bg-red-700 text-white h-14 text-lg font-semibold rounded-lg shadow-md transition-all">
          {loading ? "Processing..." : `Confirm Booking`}
        </Button>
      </div>
    </div>
  );
}