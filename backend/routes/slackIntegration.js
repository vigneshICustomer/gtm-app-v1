import express from 'express';
import { getSlackToken, deleteSlackIntegration } from '../controllers/slackIntegration_controller.js';
import { createSlack, sendNotification, getSlackStatus, removeNonTeamMembers } from '../controllers/slack_controller.js';
import { checkAuthToken } from '../middlewares/checkAuthToken.js';

const router = express.Router();

router.post('/getSlackToken', getSlackToken);
router.post('/deleteSlackIntegration', deleteSlackIntegration);
router.post('/createSlack', checkAuthToken, createSlack);
router.post('/sendNotification', sendNotification);
router.post('/removeNonTeamMembers', removeNonTeamMembers);
router.get('/getSlackStatus', checkAuthToken, getSlackStatus);

export default router;
