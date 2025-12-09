import express from "express";
import adminDashboard from "../middlewares/adminDashboard.js";

const router = express.Router();

router.post('/adminDashboard', adminDashboard);

export default router;