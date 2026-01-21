import jwt from 'jsonwebtoken';

export const authenticateToken = (req, res, next) => {
  // 1. Get the token from the Authorization header (Bearer <token>)
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: "Authentication required. Please login first." });
  }

  // 2. Verify the token using your secret key
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: "Session expired or invalid token. Please login again." });
    }

    // 3. Attach the user data (id) to the request object
    req.user = user;
    
    // 4. Move to the next function (the Booking Controller)
    next();
  });
};