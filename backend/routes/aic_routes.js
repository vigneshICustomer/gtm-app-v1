import express from 'express';
import { addLibraryHistory, getLibraryHistory, getTenantAICdata } from '../controllers/aic_controller.js';
const router = express.Router();

router.post('/addLibraryHistory', addLibraryHistory);
router.post('/getLibraryHistory', getLibraryHistory);
router.get('/getTenantAICdata', getTenantAICdata);


export default router;