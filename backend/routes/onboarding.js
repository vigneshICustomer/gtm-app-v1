import express from "express";
import {
  createAppRequest,
  approveAppRequest,
  getPendingAppRequest,
  listAllAppRequest,
  getStepStatus,
  patchStepStatus
} from "../controllers/onboarding_controller.js";
import {checkAuthToken} from "../middlewares/checkAuthToken.js";
import isGTMSuperAdmin from "../middlewares/isGTMSuperAdmin.js";
import validate from "../middlewares/validate.js";
import { onboardingValidation } from "../validations/index.js";

const router = express.Router();

router
  .route("/access")
  .post(checkAuthToken, createAppRequest)
  .get(checkAuthToken, getPendingAppRequest);

router
  .route("/stepStatus")
  .get(checkAuthToken, getStepStatus)
  .patch(checkAuthToken, patchStepStatus)

router
  .route("/approve")
  .post(
    isGTMSuperAdmin,
    validate(onboardingValidation.approveAppRequest),
    approveAppRequest
  );

router
.route("/listRequest")
.get(
  isGTMSuperAdmin,
  // validate(onboardingValidation.approveAppRequest),
  listAllAppRequest
);

export default router;
