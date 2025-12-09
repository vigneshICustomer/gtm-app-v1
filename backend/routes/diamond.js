import express from 'express';
import { fetchCalculations } from '../controllers/diamond_controller.js';

const router = express.Router();

router.post('/fetchCalculations', fetchCalculations);

export default router;
