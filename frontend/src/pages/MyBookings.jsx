import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Bus, 
  Users, 
  Download,
  X,
  TrendingUp,
  Loader2
} from "lucide-react";
import { toast } from "sonner";
import { Button, Card } from "../components/ui";
import api from "../api/axios";

export function MyBookings() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  // Fetch bookings from API
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await api.get("/bookings/my-bookings");
        setBookings(response.data);
      } catch (error) {
        console.error("Fetch error:", error);
        toast.error("Failed to load bookings");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const handleDownloadTicket = (booking) => {
    console.log("Download ticket requested for:", {
      pnr: booking.pnr,
      route: `${booking.boarding_name} → ${booking.dropping_name}`,
      journeyDate: booking.journey_date,
      totalAmount: booking.total_amount
    });
  };

  const handleCancelBooking = async (pnr) => {
    setCancelling(true);
    try {
      await api.post(`/bookings/cancel/:pnr${pnr}`);
      
      // Update local state to reflect cancellation
      setBookings(bookings.map(booking => 
        booking.pnr === pnr 
          ? { ...booking, status: "cancelled" }
          : booking
      ));

      toast.success("Booking cancelled successfully");
      setShowCancelDialog(false);
      setSelectedBooking(null);
    } catch (error) {
      console.error("Cancel error:", error);
      toast.error(error.response?.data?.message || "Failed to cancel booking");
    } finally {
      setCancelling(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      confirmed: { label: "Confirmed", class: "bg-green-600 text-white" },
      cancelled: { label: "Cancelled", class: "bg-red-600 text-white" },
      pending: { label: "Pending", class: "bg-yellow-600 text-white" }
    };

    const config = statusConfig[status] || statusConfig.pending;
    
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${config.class}`}>
        {config.label}
      </span>
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const formatTime = (timeString) => {
    if (!timeString) return 'N/A';
    return timeString.substring(0, 5); // Format HH:MM:SS to HH:MM
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-red-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading your bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate(-1)} 
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-900">My Bookings</h1>
              <p className="text-sm text-gray-500">View and manage your trips</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        {bookings.length === 0 ? (
          <Card className="bg-white p-12 text-center">
            <Bus className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No bookings yet</h3>
            <p className="text-gray-500 mb-6">Start booking your bus tickets now!</p>
            <Button 
              onClick={() => navigate("/home")}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg"
            >
              Book Now
            </Button>
          </Card>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <Card 
                key={booking.id} 
                className="bg-white border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                {/* PNR and Status */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">PNR Number</p>
                    <h3 className="text-xl font-bold text-gray-900">{booking.pnr}</h3>
                  </div>
                  {getStatusBadge(booking.status)}
                </div>

                {/* Route */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
                    <MapPin className="w-4 h-4" />
                    <span>Route</span>
                  </div>
                  <p className="text-base font-semibold text-gray-900">
                    {booking.boarding_name} → {booking.dropping_name}
                  </p>
                </div>

                {/* Journey Date */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
                    <Calendar className="w-4 h-4" />
                    <span>Journey Date</span>
                  </div>
                  <p className="text-base font-semibold text-gray-900">
                    {formatDate(booking.journey_date)}
                  </p>
                </div>

                {/* Bus Details */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
                    <Bus className="w-4 h-4" />
                    <span>Bus Details</span>
                  </div>
                  <p className="text-base font-semibold text-gray-900">
                    {booking.bus_number}
                  </p>
                  <p className="text-sm text-gray-600">
                    {formatTime(booking.departure_time)} - {formatTime(booking.arrival_time)}
                  </p>
                </div>

                {/* AI Confirmation Score */}
                {booking.status === "confirmed" && booking.confirmation_prob && (
                  <div className="bg-red-50 rounded-lg p-3 mb-4">
                    <div className="flex items-center gap-2 text-red-600 text-sm mb-1">
                      <TrendingUp className="w-4 h-4" />
                      <span className="font-medium">AI Confirmation Score</span>
                    </div>
                    <p className="text-2xl font-bold text-red-600">
                      {booking.confirmation_prob}
                    </p>
                  </div>
                )}

                {/* Total Amount */}
                <div className="flex items-center justify-between pt-4 border-t">
                  <span className="text-gray-600">Total Amount</span>
                  <span className="text-2xl font-bold text-gray-900">
                    ₹{parseFloat(booking.total_amount).toFixed(2)}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3 mt-6">
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDownloadTicket(booking);
                    }}
                    className="flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 py-3 rounded-lg font-medium"
                    disabled={booking.status === "cancelled"}
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </Button>
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedBooking(booking);
                      setShowCancelDialog(true);
                    }}
                    className="flex items-center justify-center gap-2 bg-white border border-red-300 text-red-600 hover:bg-red-50 py-3 rounded-lg font-medium"
                    disabled={booking.status === "cancelled"}
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </Button>
                </div>

                {/* Booked timestamp */}
                <p className="text-xs text-gray-400 text-center mt-4">
                  Booked on {formatDate(booking.created_at)}
                </p>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Cancel Confirmation Dialog */}
      {showCancelDialog && selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="bg-white p-6 max-w-md w-full">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Cancel Booking?</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to cancel booking <span className="font-semibold">{selectedBooking.pnr}</span>? 
              This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <Button
                onClick={() => setShowCancelDialog(false)}
                disabled={cancelling}
                className="flex-1 bg-gray-100 text-gray-700 hover:bg-gray-200 py-3 rounded-lg font-medium disabled:opacity-50"
              >
                Keep Booking
              </Button>
              <Button
                onClick={() => handleCancelBooking(selectedBooking.pnr)}
                disabled={cancelling}
                className="flex-1 bg-red-600 text-white hover:bg-red-700 py-3 rounded-lg font-medium disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {cancelling && <Loader2 className="w-4 h-4 animate-spin" />}
                Cancel Booking
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

export default MyBookings;