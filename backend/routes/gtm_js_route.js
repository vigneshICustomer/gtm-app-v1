import express from 'express';
import { getIP } from '../controllers/gtm_js.js';

const router = express.Router();

router.get('/js', getIP);

export default router;
