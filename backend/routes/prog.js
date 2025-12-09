import express from "express";
import { startAgent } from "../controllers/prog_controller.js";
const router = express.Router();

router.post('/startAgent', startAgent);

export default router;