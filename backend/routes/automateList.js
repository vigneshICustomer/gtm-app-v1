import express from 'express';
import { getAutomateListLinks } from '../controllers/automateList_controller.js';

const router = express.Router();

router.post('/getAutomateListLinks', getAutomateListLinks);

export default router;
