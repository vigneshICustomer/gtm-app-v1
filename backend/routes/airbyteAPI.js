import express from "express";
import {stopAirbyteConnection, syncAirbyte} from "../middlewares/airbyteTriggers.js";

const router = express.Router();

router.post('/airbytestop', stopAirbyteConnection);
router.post('/airbyteSync', syncAirbyte);


export default router;