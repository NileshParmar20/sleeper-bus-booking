import pool from '../config/db.js';

export const getBusLayout = async (req, res) => {
  const { date, busId = 1 } = req.query;

  try {
    const [busInfo] = await pool.query(
      'SELECT id, bus_number, bus_type, departure_time, arrival_time FROM buses WHERE id = ?',
      [busId]
    );

    const [allSeats] = await pool.query(
      'SELECT id, seat_number, seat_type, position, base_price FROM seats WHERE bus_id = ?',
      [busId]
    );

    const [bookedSeats] = await pool.query(
      `SELECT seat_id FROM passengers p 
       JOIN bookings b ON p.booking_id = b.id 
       WHERE b.bus_id = ? AND b.journey_date = ? AND b.status = 'confirmed'`,
      [busId, date]
    );

    const bookedSeatIds = bookedSeats.map(s => s.seat_id);

    const seats = allSeats.map(seat => ({
      ...seat,
      isAvailable: !bookedSeatIds.includes(seat.id)
    }));

    res.json({
      bus: busInfo[0],
      seats: seats
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};