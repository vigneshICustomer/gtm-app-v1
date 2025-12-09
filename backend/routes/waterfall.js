import express from "express";
import { createSession, startAgent, pollAgent, chatAgent } from "../controllers/waterfall_controller.js";
const router = express.Router();

router.post('/createSession', createSession);
router.post('/startAgent', startAgent);
router.post('/pollAgent', pollAgent);
router.post('/chatAgent', chatAgent);

export default router;