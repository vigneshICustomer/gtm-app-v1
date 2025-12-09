import express from 'express';
import { insertRecord, findRecord, updateRecord } from '../controllers/chromeExtension_controller.js';

const router = express.Router();

router.post('/insertRecord', insertRecord);
router.post('/findRecord', findRecord);
router.post('/updateRecord', updateRecord);

export default router;
