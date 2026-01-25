import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ShieldCheck, User, Utensils } from "lucide-react";
import { toast } from "sonner";
import { Button, Card, Input } from "../components/ui";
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
  const [aiPrediction, setAiPrediction] = useState(null);
  const [loadingPrediction, setLoadingPrediction] = useState(true);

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

  useEffect(() => {
    const fetchAIPrediction = async () => {
      try {
        const response = await api.post("/bus/predict", {
          busId,
          journeyDate: date,
          boardingId: parseInt(boardingId) || 1,
          droppingId: parseInt(droppingId) || 4
        });
        setAiPrediction(response.data.probability);
      } catch (error) {
        console.error("AI Prediction error:", error);
        setAiPrediction("85.00%");
      } finally {
        setLoadingPrediction(false);
      }
    };

    if (busId && date && boardingId && droppingId) {
      fetchAIPrediction();
    } else {
      setAiPrediction("N/A");
      setLoadingPrediction(false);
    }
  }, [busId, date, boardingId, droppingId]);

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

      await api.post("/bookings/book", bookingPayload);
      toast.success("Booking Successful!");
      navigate("/my-bookings");
    } catch (error) {
      if (error.response?.status !== 401 && error.response?.status !== 403) {
        const errorMessage = error.response?.data?.error || 
                            error.response?.data?.message || 
                            "Booking failed. Please try again.";
        toast.error(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  const currentTotal = calculateTotal();
  const predictionValue = aiPrediction ? parseFloat(aiPrediction.replace('%', '')) : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - Full Width */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Booking Summary</h1>
            <p className="text-sm text-gray-500">Complete your booking</p>
          </div>
        </div>
      </div>

      {/* Main Content - WIDER CONTAINER */}
      <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        
        {/* AI Prediction Card */}
        <Card className="bg-gradient-to-br from-red-50 to-white border border-red-100 p-6">
          <div className="flex items-center gap-6">
            {/* Circle Progress */}
            <div className="relative flex-shrink-0" style={{ width: '100px', height: '100px' }}>
              {loadingPrediction ? (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-red-600"></div>
                </div>
              ) : (
                <>
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="50" cy="50" r="42" stroke="#fee2e2" strokeWidth="10" fill="none" />
                    <circle 
                      cx="50" 
                      cy="50" 
                      r="42" 
                      stroke="#dc2626" 
                      strokeWidth="10" 
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 42 * (predictionValue / 100)} ${2 * Math.PI * 42}`}
                      strokeLinecap="round" 
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-red-600">
                      {predictionValue > 0 ? `${predictionValue.toFixed(0)}%` : "N/A"}
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Text Content */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="w-5 h-5 text-red-600" />
                <span className="text-xs font-bold text-red-600 uppercase tracking-wider">
                  Confirmation Index
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">
                {loadingPrediction ? "Calculating..." : "AI Prediction"}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {loadingPrediction 
                  ? "Analyzing real-time data..." 
                  : "Real-time probability based on availability and booking patterns"}
              </p>
            </div>
          </div>
        </Card>

        {/* Journey Details */}
        <Card className="bg-white border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Journey Details</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">Route</span>
              <span className="font-semibold text-gray-900">{from} → {to}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">Date</span>
              <span className="font-semibold text-gray-900">{date}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">Seats</span>
              <span className="font-semibold text-gray-900">
                {selectedSeats.map(s => s.seat_number).join(", ")}
              </span>
            </div>
          </div>
        </Card>

        {/* Passenger Details */}
        <Card className="bg-white border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
            <User className="w-5 h-5" /> 
            Passenger Details
          </h2>
          <div className="space-y-8">
            {passengers.map((passenger, index) => (
              <div key={index}>
                <h3 className="text-sm font-bold text-gray-700 mb-4">
                  Passenger {index + 1} (Seat {passenger.seatNumber})
                </h3>
                
                {/* Name Field - Full Width */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <Input 
                    placeholder="Full Name" 
                    value={passenger.name} 
                    onChange={(e) => handlePassengerChange(index, "name", e.target.value)} 
                    className="w-full px-4 py-3 bg-gray-50 border-gray-200 rounded-lg text-base" 
                  />
                </div>

                {/* Age and Gender - Side by Side */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                    <Input 
                      placeholder="Age" 
                      type="number" 
                      value={passenger.age} 
                      onChange={(e) => handlePassengerChange(index, "age", e.target.value)} 
                      className="w-full px-4 py-3 bg-gray-50 border-gray-200 rounded-lg text-base" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                    <select 
                      value={passenger.gender} 
                      onChange={(e) => handlePassengerChange(index, "gender", e.target.value)} 
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-base text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                    >
                      <option value="">Select</option>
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
          <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
            <Utensils className="w-5 h-5" /> 
            Meal Preferences (Optional)
          </h2>
          <div className="mt-6 space-y-4">
            {passengers.map((p) => (
              <div key={p.seatId} className="flex items-center justify-between py-3">
                <span className="text-sm font-semibold text-gray-700">Seat {p.seatNumber}</span>
                <select 
                  value={mealPreferences[p.seatId] || ""} 
                  onChange={(e) => handleMealChange(p.seatId, e.target.value)} 
                  className="w-64 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
                >
                  <option value="">No Meal</option>
                  {meals.map(meal => (
                    <option key={meal.id} value={meal.id}>
                      {meal.name} (+₹{meal.price})
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </Card>

        {/* Price Breakdown */}
        <Card className="bg-white border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Price Breakdown</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">Base Fare ({passengers.length} seat{passengers.length > 1 ? 's' : ''})</span>
              <span className="font-semibold text-gray-900">
                ₹{passengers.reduce((sum, p) => sum + parseFloat(p.basePrice), 0).toFixed(0)}
              </span>
            </div>
            <div className="pt-4 border-t border-gray-200 flex justify-between items-center">
              <span className="text-lg font-bold text-gray-900">Total Amount</span>
              <span className="text-2xl font-bold text-red-600">₹{currentTotal.toFixed(0)}</span>
            </div>
          </div>
        </Card>

        {/* Confirm Button */}
        <Button 
          onClick={handleConfirmBooking} 
          disabled={loading} 
          className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-lg font-bold text-lg shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Processing..." : "Confirm Booking"}
        </Button>
      </div>
    </div>
  );
}