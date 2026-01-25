import express from "express";
import { authenticateToken } from "../middleware/authMiddleware.js";
import { bookTicket, cancelBooking, getMyBookings, confirmBooking } from "../controllers/bookingController.js";

const router = express.Router();

router.use(authenticateToken);

router.post('/book', bookTicket);
router.post("/confirm", confirmBooking);
router.get('/history', getMyBookings);
router.post('/cancel/:pnr', cancelBooking);

export default router;