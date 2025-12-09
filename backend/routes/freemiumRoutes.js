import express from 'express';
import { getAuditReport, getLeads, savefICP, shareCSVData, getFileStatus } from '../controllers/freemium_controller.js';
import frequestTrigger from '../middlewares/frequestTrigger.js';

const router = express.Router();

router.post('/getLeads', getLeads);
router.post('/saveficp', savefICP);
// router.post('/shareCSVData', shareCSVData, frequestTrigger);
router.post('/shareCSVData', shareCSVData);
router.post('/getAuditReport', getAuditReport);
router.post('/getFileStatus', getFileStatus)
export default router;
