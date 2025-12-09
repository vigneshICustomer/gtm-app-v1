import express from 'express';
import { establishConnection, writeInSheet } from '../controllers/googleAPI_controller.js';
import { addCalendarEvents } from '../controllers/googleAPI_controller.js';

const router = express.Router();

router.post('/establishConnection', establishConnection);
router.post('/writeInSheet', writeInSheet);
router.post('/addCalendarEvents', addCalendarEvents)

export default router;
