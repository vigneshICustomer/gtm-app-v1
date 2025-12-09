import express from "express";
import panda_nlpFetch from "../middlewares/panda_nlpFetch.js";

const router = express.Router();

router.post('/pandaNlpFetch', panda_nlpFetch);

export default router;