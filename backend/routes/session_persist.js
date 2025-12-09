import express from 'express'
import { session_persistence } from '../controllers/session_persistence.js';

const router = express.Router()

router.get("/persist", session_persistence)

export default router;