import express from "express";
import { getAuthUserDetails } from "../controllers/auth_controller.js";
import {checkAuthToken} from "../middlewares/checkAuthToken.js";

const router = express.Router();

router.route("/").get(checkAuthToken, getAuthUserDetails);

export default router;
