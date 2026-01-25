import pool from '../config/db.js';
import { getAIProbability } from '../utils/aiCaller.js';

export const bookTicket = async (req, res) => {
  const { busId, journeyDate, boardingId, droppingId, passengers } = req.body;
  const userId = req.user.id; 
  const pnr = 'PNR' + Math.random().toString(36).substr(2, 9).toUpperCase();

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [stations] = await connection.query(
      'SELECT id, distance_from_start FROM stations WHERE id IN (?, ?)',
      [boardingId, droppingId]
    );

    const startStation = stations.find(s => s.id === boardingId);
    const endStation = stations.find(s => s.id === droppingId);
    
    if (!startStation || !endStation) {
      throw new Error("Invalid boarding or dropping station selected.");
    }

    const distance = endStation.distance_from_start - startStation.distance_from_start;
    const ratePerKm = 2.5; 

    let totalAmount = 0;
    const processedPassengers = [];

    for (let p of passengers) {
      const [seatRows] = await connection.query('SELECT base_price FROM seats WHERE id = ?', [p.seatId]);
      const [mealRows] = await connection.query('SELECT price FROM meals WHERE id = ?', [p.mealId]);
      
      let individualFare = distance * ratePerKm;

      if (p.age < 12) {
        individualFare *= 0.5; 
      }

      const mealPrice = mealRows[0] ? parseFloat(mealRows[0].price) : 0;
      const finalFare = individualFare + mealPrice;
      
      totalAmount += finalFare;
      processedPassengers.push({ ...p, calculatedFare: finalFare });
    }

    // 3. Prepare AI Features for Prediction
    const jDate = new Date(journeyDate);
    const daysBefore = Math.max(1, Math.ceil((jDate - new Date()) / (1000 * 60 * 60 * 24)));
    const dow = jDate.getDay();
    const isWeekend = (dow === 0 || dow === 6) ? 1 : 0;

    const [[{ availCount }]] = await connection.query(
      `SELECT COUNT(*) as availCount FROM seats 
       WHERE bus_id = ? AND id NOT IN (
         SELECT seat_id FROM passengers p 
         JOIN bookings b ON p.booking_id = b.id 
         WHERE b.journey_date = ? AND b.status = 'confirmed'
       )`,
      [busId, journeyDate]
    );
    const ratio = availCount / 40;

    const aiFeatures = [daysBefore, boardingId, droppingId, availCount, dow, isWeekend, ratio];
    const predictionProb = await getAIProbability(aiFeatures);

    const [bookingResult] = await connection.query(
      `INSERT INTO bookings (pnr, user_id, bus_id, journey_date, boarding_station_id, dropping_station_id, total_amount, confirmation_prob) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [pnr, userId, busId, journeyDate, boardingId, droppingId, totalAmount, parseFloat(predictionProb)]
    );

    const bookingId = bookingResult.insertId;

    // 5. Insert Passengers with calculated fares
    for (let pp of processedPassengers) {
      await connection.query(
        `INSERT INTO passengers (booking_id, seat_id, name, age, gender, meal_id, fare) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [bookingId, pp.seatId, pp.name, pp.age, pp.gender, pp.mealId, pp.calculatedFare]
      );
    }

    await connection.commit();
    
    res.status(201).json({
      message: "Booking Successful!",
      pnr,
      totalAmount: totalAmount.toFixed(2),
      confirmation_prob: predictionProb 
    });

  } catch (error) {
    await connection.rollback();
    res.status(500).json({ error: error.message });
  } finally {
    connection.release();
  }
};

// server/src/controllers/bookingController.js
export const getMyBookings = async (req, res) => {
  const userId = req.user.id;
  try {
    const [bookings] = await pool.query(
      `SELECT b.*, bu.bus_number, bu.departure_time, bu.arrival_time,
       s1.name as boarding_name, s2.name as dropping_name
       FROM bookings b
       JOIN buses bu ON b.bus_id = bu.id
       JOIN stations s1 ON b.boarding_station_id = s1.id
       JOIN stations s2 ON b.dropping_station_id = s2.id
       WHERE b.user_id = ? ORDER BY b.created_at DESC`,
      [userId]
    );
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const confirmBooking = async (req, res) => {
  const { pnr } = req.body;
  try {
    const [result] = await pool.query(
      'UPDATE bookings SET status = "confirmed" WHERE pnr = ? AND user_id = ?',
      [pnr, req.user.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Booking not found or unauthorized" });
    }
    
    res.json({ message: "Booking confirmed successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
export const cancelBooking = async (req, res) => {
  const { pnr } = req.params;
  const userId = req.user.id; 

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const [booking] = await connection.query(
      'SELECT id, status FROM bookings WHERE pnr = ? AND user_id = ?',
      [pnr, userId]
    );

    if (booking.length === 0) {
      return res.status(404).json({ message: "Booking not found or unauthorized" });
    }

    if (booking[0].status === 'cancelled') {
      return res.status(400).json({ message: "Booking is already cancelled" });
    }

    await connection.query(
      'UPDATE bookings SET status = "cancelled" WHERE pnr = ?',
      [pnr]
    );

    await connection.commit();
    res.json({ message: "Booking cancelled successfully", pnr });

  } catch (error) {
    await connection.rollback();
    res.status(500).json({ error: error.message });
  } finally {
    connection.release();
  }
};