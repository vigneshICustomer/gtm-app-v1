import express from "express";
import { checkAccountExists, createTempTable, getPicklistValues, insertIntoTempTable, sfPush, dropCreatedTable } from "../controllers/championTracking_controller.js";
import { checkAuthToken } from "../middlewares/checkAuthToken.js";

const router = express.Router();

router.post('/getPicklistValues', checkAuthToken, getPicklistValues);
router.post('/checkAccountExists', checkAccountExists);
router.post('/createTempTable', createTempTable);
router.post('/insertIntoTempTable', insertIntoTempTable);
router.post('/sfPush', sfPush);
router.post('/dropCreatedTable', dropCreatedTable);

export default router;