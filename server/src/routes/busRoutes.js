import express from 'express';
import { getBusLayout } from '../controllers/seatController.js';
import { getAllMeals } from '../controllers/mealController.js';
import { bookTicket, cancelBooking, getMyBookings } from '../controllers/bookingController.js';
import { getPrediction } from '../controllers/predictionController.js.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/layout', getBusLayout);
router.get('/meals', getAllMeals);

// Protected routes
router.post('/predict', authenticateToken, getPrediction);
router.post('/book', authenticateToken, bookTicket);
router.get('/my-bookings', authenticateToken, getMyBookings);
router.post('/cancel/:pnr', authenticateToken, cancelBooking);

export default router;