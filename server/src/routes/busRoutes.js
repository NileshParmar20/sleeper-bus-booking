import express from 'express';
import { getBusLayout } from '../controllers/seatController.js';
import { getAllMeals } from '../controllers/mealController.js';
import { getPrediction } from '../controllers/predictionController.js.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/layout', getBusLayout);
router.get('/meals', getAllMeals);

router.post('/predict', authenticateToken, getPrediction);

export default router;