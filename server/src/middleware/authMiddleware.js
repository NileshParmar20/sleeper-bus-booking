import jwt from 'jsonwebtoken';
import pool from '../config/db.js'; 

export const authenticateToken = async (req, res, next) => {
  // 1. Get the token from the Authorization header (Bearer <token>)
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: "Authentication required. Please login first." });
  }

  try {
    // 2. Check if the token is blacklisted
    const [blacklisted] = await pool.query('SELECT * FROM token_blacklist WHERE token = ?', [token]);
    if (blacklisted.length > 0) {
      return res.status(401).json({ message: "Session expired. Please login again." });
    }

    // 3. Verify the token using your secret key
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
      if (err) {
        return res.status(403).json({ message: "Session expired or invalid token. Please login again." });
      }

      // 4. Attach the user data (id) to the request object
      req.user = user;

      // 5. Move to the next function (the Controller)
      next();
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};