import { useState, useEffect } from 'react';
import api from '../api/axios';

const Booking = () => {
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [journeyDate, setJourneyDate] = useState('2026-01-25');

  useEffect(() => {
    fetchLayout();
  }, [journeyDate]);

  const fetchLayout = async () => {
    // Matches getBusLayout in seatController.js 
    const { data } = await api.get(`/bus/layout?date=${journeyDate}&busId=1`);
    setSeats(data);
  };

  const handleBooking = async () => {
    const payload = {
      busId: 1,
      journeyDate,
      boardingId: 1, // Example: Ahmedabad 
      droppingId: 4, // Example: Mumbai 
      passengers: selectedSeats.map(s => ({
        seatId: s.id,
        name: "User Name",
        age: 25,
        gender: "M",
        mealId: 1 // Standard Veg Thali 
      }))
    };

    try {
      const { data } = await api.post('/bus/book', payload);
      alert(`Booking Success! PNR: ${data.pnr}\nConfirmation Probability: ${data.confirmation_prob}%`);
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed");
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Select Your Seats</h2>
      <div className="grid grid-cols-4 gap-4 max-w-md">
        {seats.map(seat => (
          <button
            key={seat.id}
            disabled={!seat.isAvailable}
            onClick={() => setSelectedSeats([...selectedSeats, seat])}
            className={`p-4 border rounded ${
              !seat.isAvailable ? 'bg-gray-300' : 'bg-white hover:bg-blue-100'
            } ${selectedSeats.find(s => s.id === seat.id) ? 'bg-blue-500 text-white' : ''}`}
          >
            {seat.seat_number}
          </button>
        ))}
      </div>
      <button 
        onClick={handleBooking}
        className="mt-6 bg-green-600 text-white px-6 py-2 rounded shadow"
      >
        Book Now
      </button>
    </div>
  );
};

export default Booking;