import express from "express";
import { saveFreshReport, displayTable, saveToDashboard, getDashboardData, getQueryReport, getReport, updateChartType, getColumns, addColumns, liveTable, updateInsightTable, getCredits, enrichColumns, updateDataforSpreadsheet, bulkEnrich, validate, saveFilters, fetchFilters, updateChartName, deleteReport, removeChartFromDashboard, signalEmailAPI, cleanAndNormalizeData, peopleCleanAndNormalizeData, getRemainingCredits } from "../controllers/insights_controller.js";
import { getAPIkey, checkAuthToken } from "../middlewares/checkAuthToken.js";
const router = express.Router();

router.post('/saveFreshReport', saveFreshReport);
router.post('/displayTable', displayTable)
router.post('/saveToDashboard', saveToDashboard)
router.post('/getDashboardData', getDashboardData)
router.post('/getQueryReport', getQueryReport)
router.post('/getReport', getReport)
router.post('/updateChartType', updateChartType)
router.post('/updateChartName', updateChartName)
router.post('/getColumns', getColumns)
router.post('/addColumns', addColumns)
router.post('/liveTable', liveTable)
router.post('/updateInsightTable', updateInsightTable)
router.post('/getCredits', getCredits)
router.post('/remaining-credits', checkAuthToken, getRemainingCredits)
router.post('/enrichColumns', getAPIkey , enrichColumns)
router.post('/update-spreadsheet', updateDataforSpreadsheet);
router.post('/bulkEnrichUpdate', bulkEnrich)
router.post('/validate', getAPIkey, validate)
router.post('/saveFilters', saveFilters)
router.post('/fetchFilters', fetchFilters)
router.post('/deleteReport', deleteReport)
router.post('/removeChartFromDashboard', removeChartFromDashboard)
router.post('/signalEmailAPI', signalEmailAPI)
router.post('/clean-normalize', cleanAndNormalizeData)
router.post('/people-clean-normalize', peopleCleanAndNormalizeData)

export default router;
