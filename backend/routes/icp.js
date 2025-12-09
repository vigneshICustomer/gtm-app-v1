import express from "express";
import { getAllIcpData, createICPRecord, updateICPRecord, deleteICPRecord, activeICPRecord, downloadICPRecord, updatePDFRows, getIcpData, generateICP, addICPonChange, createICPRecordWithoutID, checkForExistingName } from "../controllers/icp_controller.js";
import icpBuilding from '../middlewares/icpBuilding.js';

const router = express.Router();

router.post('/alldata', getAllIcpData);
router.post('/icpData/:id', getIcpData);
router.post('/create/:id', icpBuilding, createICPRecord);
router.post('/create', icpBuilding, createICPRecordWithoutID);
router.post('/update/:id', icpBuilding, updateICPRecord);
router.post('/delete/:id', deleteICPRecord);
router.post('/active/:id/:status', activeICPRecord);
router.get('/download/:id/:name', downloadICPRecord);
router.post('/updatePDFRows/:id', updatePDFRows);
router.post('/generateICP/:id', generateICP);
router.post('/addICPonChange/:id', addICPonChange);
router.post('/checkForExistingName', checkForExistingName);

export default router;