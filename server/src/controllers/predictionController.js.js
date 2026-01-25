import pool from '../config/db.js';
import { getAIProbability } from '../utils/aiCaller.js';

export const getPrediction = async (req, res) => {
  const { busId, journeyDate, boardingId, droppingId } = req.body;

  try {
    // 1. Prepare AI Features
    const jDate = new Date(journeyDate);
    const daysBefore = Math.max(1, Math.ceil((jDate - new Date()) / (1000 * 60 * 60 * 24)));
    const dow = jDate.getDay();
    const isWeekend = (dow === 0 || dow === 6) ? 1 : 0;

    // 2. Calculate real-time availability count
    const [[{ availCount }]] = await pool.query(
      `SELECT COUNT(*) as availCount FROM seats 
       WHERE bus_id = ? AND id NOT IN (
         SELECT seat_id FROM passengers p 
         JOIN bookings b ON p.booking_id = b.id 
         WHERE b.journey_date = ? AND b.status = 'confirmed'
       )`,
      [busId, journeyDate]
    );
    
    const ratio = availCount / 40; // Assuming 40 total seats per bus

    // 3. Get AI Prediction
    const aiFeatures = [daysBefore, boardingId, droppingId, availCount, dow, isWeekend, ratio];
    const predictionProb = await getAIProbability(aiFeatures);

    res.status(200).json({
      probability: predictionProb,
      availableSeats: availCount,
      daysBeforeJourney: daysBefore
    });

  } catch (error) {
    console.error("Prediction error:", error);
    res.status(500).json({ error: error.message });
  }
};