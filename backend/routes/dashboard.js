import express from 'express';
import { getDashboardData, getICPList, IndustryCount, RevenueCount, CountryCount, EmployeeCount, RegionCount, ICPCount, ListCount } from '../controllers/dashboard_controller.js';

const router = express.Router();

router.post('/data', getDashboardData);
router.post('/getICPList', getICPList);
router.post('/industryCount', IndustryCount);
router.post('/revenueCount', RevenueCount);
router.post('/countryCount', CountryCount);
router.post('/regionCount', RegionCount);
router.post('/employeeCount', EmployeeCount);
router.post('/icpCount', ICPCount);
router.post('/listCount', ListCount);

export default router;