import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Download, Trash2, Calendar, MapPin, Bus } from "lucide-react";
import { toast } from "sonner";
import { Card, Button, Badge } from "../components/ui";
import axios from "../api/axios";

 function MyBookings() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch bookings from backend
  const fetchBookings = async () => {
    try {
      setLoading(true);
      // Ensure your backend has an endpoint to get user-specific bookings
      const response = await axios.get("/bus/my-bookings"); 
      setBookings(response.data);
    } catch (error) {
      console.error("Fetch error:", error);
      toast.error("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (pnr) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;

    try {
      // Logic matching backend cancelBooking
      const response = await axios.post(`/bus/cancel/${pnr}`);
      toast.success(response.data.message);
      fetchBookings(); // Refresh list
    } catch (error) {
      toast.error(error.response?.data?.message || "Cancellation failed");
    }
  };

  const handleDownload = (booking) => {
    // Basic print logic to simulate ticket download
    window.print();
    toast.info("Preparing ticket for download...");
  };

  if (loading) return <div className="p-10 text-center text-gray-500">Loading your tickets...</div>;

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
          <button onClick={() => navigate("/")} className="p-2 hover:bg-gray-100 rounded-lg">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">My Bookings</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {bookings.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200">
            <Bus className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">No bookings found yet.</p>
            <Button onClick={() => navigate("/")} className="mt-4 bg-red-600">Book a Ticket</Button>
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.map((booking) => (
              <Card key={booking.id} className="overflow-hidden border-none shadow-md bg-white">
                {/* Ticket Top Section */}
                <div className="bg-red-600 p-4 text-white flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Bus className="w-5 h-5" />
                    <span className="font-bold tracking-wider">{booking.bus_number}</span>
                  </div>
                  <Badge className={`${booking.status === 'confirmed' ? 'bg-green-500' : 'bg-gray-500'} border-none`}>
                    {booking.status.toUpperCase()}
                  </Badge>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                    {/* Route Info */}
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-red-600 mt-1" />
                        <div>
                          <p className="text-xs text-gray-400 uppercase font-bold tracking-tighter">From</p>
                          <p className="text-lg font-bold text-gray-900">{booking.boarding_name}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                        <div>
                          <p className="text-xs text-gray-400 uppercase font-bold tracking-tighter">To</p>
                          <p className="text-lg font-bold text-gray-900">{booking.dropping_name}</p>
                        </div>
                      </div>
                    </div>

                    {/* Journey Stats */}
                    <div className="border-l border-r border-gray-100 px-6 space-y-4 text-center">
                      <div>
                        <p className="text-xs text-gray-400 uppercase font-bold">Journey Date</p>
                        <p className="font-bold text-gray-900">{new Date(booking.journey_date).toDateString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 uppercase font-bold">PNR Number</p>
                        <p className="font-mono font-bold text-red-600 text-lg">{booking.pnr}</p>
                      </div>
                    </div>

                    {/* AI Score Section */}
                    <div className="flex flex-col items-center justify-center bg-red-50 rounded-xl p-4 border border-red-100">
                      <p className="text-[10px] text-red-600 font-bold uppercase mb-1">Confirmation Index®</p>
                      <span className="text-3xl font-black text-red-600">{booking.confirmation_prob}%</span>
                      <p className="text-[10px] text-red-400 text-center mt-1 font-medium">Predicted by AI Model</p>
                    </div>
                  </div>

                  {/* Actions Area */}
                  <div className="mt-8 pt-6 border-t flex flex-wrap gap-4 justify-between items-center">
                    <div className="flex gap-4">
                      <Button 
                        variant="outline" 
                        onClick={() => handleDownload(booking)}
                        className="flex items-center gap-2 border-gray-200 text-gray-600 hover:bg-gray-50"
                      >
                        <Download className="w-4 h-4" /> Download Ticket
                      </Button>
                      {booking.status === 'confirmed' && (
                        <Button 
                          variant="ghost" 
                          onClick={() => handleCancel(booking.pnr)}
                          className="flex items-center gap-2 text-red-600 hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" /> Cancel Booking
                        </Button>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400">Total Amount Paid</p>
                      <p className="text-xl font-bold text-gray-900">₹{parseFloat(booking.total_amount).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyBookings;