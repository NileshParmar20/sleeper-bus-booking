// routes/bookingRoutes.js
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { confirmBooking } from "../controllers/bookingController.js";

const router = express.Router();

router.post("/confirm", protect, confirmBooking);

export default router;
