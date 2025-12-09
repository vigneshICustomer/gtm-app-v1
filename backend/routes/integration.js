import express from "express";
import { getUserIntegrations, integrationStatus } from "../controllers/integration_controller.js";
import {saveMailchimpToken, mailChimpStatus, getMailChimpAudience, pushToMailChimp} from "../controllers/mailchimpInt.js";
import { handleGBQcode } from "../controllers/gbq_controller.js";
import { checkAuthToken } from "../middlewares/checkAuthToken.js";
const router = express.Router();

router.post('/integrationStatus', integrationStatus);
router.post('/integrationList', checkAuthToken, getUserIntegrations)
router.post('/saveMailchimpToken', checkAuthToken, saveMailchimpToken);
router.post('/mailChimpStatus', checkAuthToken, mailChimpStatus);
router.post('/getMailChimpAudience', checkAuthToken, getMailChimpAudience);
router.post('/pushToMailChimp', checkAuthToken, pushToMailChimp);
// router.post('/handleGBQcode', handleGBQcode);


export default router;