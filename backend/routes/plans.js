import express from "express";
import validate from "../middlewares/validate.js";
import { planValidation } from "../validations/index.js";
import {
  createFreemiumPlan,
  getAllPlans,
} from "../controllers/plans_controller.js";
import isGTMSuperAdmin from "../middlewares/isGTMSuperAdmin.js";

const router = express.Router();

router
  .route("/")
  .post(
    isGTMSuperAdmin,
    validate(planValidation.createFreemiumPlan),
    createFreemiumPlan
  )
  .get(isGTMSuperAdmin, getAllPlans);

export default router;
