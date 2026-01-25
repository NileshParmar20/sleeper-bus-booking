import pool from '../config/db.js';
import { getAIProbability } from '../utils/aiCaller.js';

const TOTAL_SEATS_PER_BUS = 40;

export const getPrediction = async (req, res) => {
  const { busId, journeyDate, boardingId, droppingId } = req.body;

  try {
    const jDate = new Date(journeyDate);
    const daysBefore = Math.max(1, Math.ceil((jDate - new Date()) / (1000 * 60 * 60 * 24)));
    const dow = jDate.getDay();
    const isWeekend = (dow === 0 || dow === 6) ? 1 : 0;

    const [[{ availCount }]] = await pool.query(
      `SELECT COUNT(*) as availCount FROM seats 
       WHERE bus_id = ? AND id NOT IN (
         SELECT seat_id FROM passengers p 
         JOIN bookings b ON p.booking_id = b.id 
         WHERE b.journey_date = ? AND b.status = 'confirmed'
       )`,
      [busId, journeyDate]
    );
    
    const ratio = availCount / TOTAL_SEATS_PER_BUS;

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