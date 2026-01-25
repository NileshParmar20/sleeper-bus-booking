import express from 'express';
import { sendOTP, verifyOTP , logout } from '../controllers/authController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/send-otp', sendOTP);
router.post('/verify-otp', verifyOTP);
router.post('/logout', logout);

// Token verification endpoint - protected route
router.get('/verify', authenticateToken, (req, res) => {
  // If we reach here, the token is valid (middleware passed)
  res.json({ 
    valid: true, 
    user: { 
      id: req.user.id,
      phone: req.user.phone 
    } 
  });
});

export default router;