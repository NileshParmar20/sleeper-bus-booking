import express from 'express';
import { getBusLayout } from '../controllers/seatController.js';
import { getAllMeals } from '../controllers/mealController.js';
import { bookTicket ,cancelBooking } from '../controllers/bookingController.js';
import { authenticateToken } from '../middleware/authMiddleware.js'; // Import it here

const router = express.Router();

// Public routes (Anyone can see seats and meals)
router.get('/layout', getBusLayout);
router.get('/meals', getAllMeals);

// Protected route (Only logged-in users can book)
router.post('/book', authenticateToken, bookTicket);

// Add this line to your routes
router.post('/cancel/:pnr', authenticateToken, cancelBooking);

export default router;