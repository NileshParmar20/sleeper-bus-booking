import pool from '../config/db.js';

export const getBusLayout = async (req, res) => {
  const { date, busId = 1 } = req.query; // Defaulting to our GJ01 bus

  try {
    // 1. Fetch all physical seats for this bus
    const [allSeats] = await pool.query(
      'SELECT id, seat_number, seat_type, position, base_price FROM seats WHERE bus_id = ?',
      [busId]
    );

    // 2. Fetch already booked seats for this specific date
    const [bookedSeats] = await pool.query(
      `SELECT seat_id FROM passengers p 
       JOIN bookings b ON p.booking_id = b.id 
       WHERE b.bus_id = ? AND b.journey_date = ? AND b.status = 'confirmed'`,
      [busId, date]
    );

    const bookedSeatIds = bookedSeats.map(s => s.seat_id);

    // 3. Map availability
    const layout = allSeats.map(seat => ({
      ...seat,
      isAvailable: !bookedSeatIds.includes(seat.id)
    }));

    res.json(layout);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};