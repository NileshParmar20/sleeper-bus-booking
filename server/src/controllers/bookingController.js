import pool from '../config/db.js';

export const bookTicket = async (req, res) => {
  const { busId, journeyDate, boardingId, droppingId, passengers } = req.body;
  const userId = req.user.id; // From our Auth Middleware
  const pnr = 'PNR' + Math.random().toString(36).substr(2, 9).toUpperCase();

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    let totalAmount = 0;

    // 1. Validate Seats & Calculate Total
    for (let p of passengers) {
      const [seat] = await connection.query('SELECT base_price FROM seats WHERE id = ?', [p.seatId]);
      const [meal] = await connection.query('SELECT price FROM meals WHERE id = ?', [p.mealId]);
      
      totalAmount += parseFloat(seat[0].base_price) + (meal[0] ? parseFloat(meal[0].price) : 0);
    }

    // 2. Insert into Bookings Table
    const [bookingResult] = await connection.query(
      `INSERT INTO bookings (pnr, user_id, bus_id, journey_date, boarding_station_id, dropping_station_id, total_amount) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [pnr, userId, busId, journeyDate, boardingId, droppingId, totalAmount]
    );

    const bookingId = bookingResult.insertId;

    // 3. Insert Passengers & link Meals
    for (let p of passengers) {
      await connection.query(
        `INSERT INTO passengers (booking_id, seat_id, name, age, gender, meal_preference) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [bookingId, p.seatId, p.name, p.age, p.gender, p.mealName]
      );
    }

    await connection.commit();
    
    // 4. Response with Mock Prediction (Phase 3 will make this dynamic)
    res.status(201).json({
      message: "Booking Successful!",
      pnr,
      totalAmount,
      confirmation_prob: "95.00%" // Temporary mock
    });

  } catch (error) {
    await connection.rollback();
    res.status(500).json({ error: error.message });
  } finally {
    connection.release();
  }
};