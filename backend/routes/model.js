import express from 'express';
import { checkAuthToken } from '../middlewares/checkAuthToken.js';
import {
    getModels,
    updateModelQuery,
    createModel,
    getTableColumns,
    getModelColumns,
    previewModelwithSqlQuery,
    getModelInfo,
    fetchModels,
    getSources,
    getModelsBySourceTable,
    getQueryColumns,
    checkPicklistEligibility,
    updateModelPicklistValues,
    getPickListFromModelData
} from '../controllers/model_controller.js';

import {
    getModelRelationships,
    createModelRelationship,
    deleteModelRelationship
} from '../controllers/model_relationships_controller.js';

const router = express.Router();

// Model routes - matching existing frontend paths
router.get('/', checkAuthToken, getModels);
router.post('/create', checkAuthToken, createModel);
router.post('/update-query', checkAuthToken, updateModelQuery);
router.post('/update-picklist-values', checkAuthToken, updateModelPicklistValues)
router.post('/get-columns', checkAuthToken, getTableColumns);
router.get('/model-columns', checkAuthToken, getModelColumns);
router.get('/columns-of-query', checkAuthToken, getQueryColumns);
router.post('/preview-sql', checkAuthToken, previewModelwithSqlQuery);
router.post('/model-details', checkAuthToken, getModelInfo);
router.post('/fetch', checkAuthToken, fetchModels);
router.post('/sources', checkAuthToken, getSources);
router.get('/by-source-table/:source_table/:tenant_id', checkAuthToken, getModelsBySourceTable);
router.post('/check-picklist-eligibility', checkAuthToken, checkPicklistEligibility);
router.post('/get-picklist-values', getPickListFromModelData)

// Model relationship routes
router.get('/relationships', checkAuthToken, getModelRelationships);
router.post('/relationships', checkAuthToken, createModelRelationship);
router.delete('/relationships/:id', checkAuthToken, deleteModelRelationship);

export default router;
