import express from "express";
import { fetchDBTAccount, fetchDBTProjectsForAccount } from "../controllers/dbt_extension_controller.js";

const router = express.Router();

router.post('/dbtFetchAccount', fetchDBTAccount);
router.post('/dbtFetchProjectsForAccount', fetchDBTProjectsForAccount);


export default router;