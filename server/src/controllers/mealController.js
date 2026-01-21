import pool from '../config/db.js';

export const getAllMeals = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM meals WHERE available = 1');
    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};