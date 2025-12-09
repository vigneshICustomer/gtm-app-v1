import express from "express";
import { bioOracleInput, bioOracleOutput } from "../middlewares/bioOracle.js";
const router = express.Router();

router.post('/bioOracleInput', bioOracleInput);
router.post('/bioOracleOutput', bioOracleOutput);

export default router;