import express from "express";
import sendSlack from "../controllers/sendMessageSlack.js";
const router = express.Router();

router.post('/sendSlackMessage', sendSlack);

export default router;