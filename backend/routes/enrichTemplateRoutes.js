import express from "express";
import { deleteTemplate } from "../controllers/enrichTemplate_controller.js";

const router = express.Router();

router.post('/deleteTemplate', deleteTemplate);

export default router;