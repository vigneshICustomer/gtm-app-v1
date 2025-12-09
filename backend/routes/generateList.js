import express from 'express';
import { getTenantID, createListRecord, getAllListData, updateListRecord, deleteListRecord } from '../controllers/generateList_controller.js';

const router = express.Router();

router.post('/getTenant', getTenantID);
router.post('/createListRecord', createListRecord)
router.post('/getAllListData', getAllListData)
router.post('/updateListRecord/:id', updateListRecord)
router.post('/deleteListRecord/:id', deleteListRecord)

export default router;
