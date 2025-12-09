import express from 'express';
import { 
    getSAMfilterCriteria, 
    searchAccounts, 
    getSegmentFilerCriteria, 
    getAllSegmentForOrganisation, 
    saveSegmentData, 
    saveAudienceCreateTable, 
    getAllAudience, 
    createTrainingData, 
    getSegmentFilerCriteriaCount, 
    getAudienceData, 
    pushSegmentToSalesforce, 
    getAudienceAndSegmentStats, 
    sendStatusNotification, 
    syncToSalesforce, 
    getCloudWatchLogs,
    createFolder,
    getFolders,
    deleteFolder,
    addSegmentToFolder,
    getSegmentTableData,
    saveUserFilter,
    getUserFilters,
    deleteUserFilter,
    getSalesforcePicklistValues,
    getSegmentsMetaUsingParentModel,
    updateAudienceMetaData,
    getSegmentFields,
    pushSegmentToMailchimp,
    editAudienceDataTable
} from '../controllers/audience_controller.js';
import logToCloudWatchLogs from '../cloudWatch.js';

const router = express.Router();

// User Filters routes
router.post('/filters', saveUserFilter);
router.get('/filters', getUserFilters);
router.delete('/filters/:filter_id', deleteUserFilter);

// Folder routes
router.post('/folders', createFolder);
router.get('/folders', getFolders);
router.delete('/folders/:folder_id', deleteFolder);
router.post('/folders/add-segment', addSegmentToFolder);

// Existing routes
router.post('/cloudwatch-logs', getCloudWatchLogs);
router.post('/sam-filter-criteria', getSAMfilterCriteria);
router.post('/search-master-data', searchAccounts);
router.post('/segment-filter-criteria', getSegmentFilerCriteria);
router.post('/segment-filter-criteria-count', getSegmentFilerCriteriaCount);
router.post('/fetch-all-segments', getAllSegmentForOrganisation);
router.post('/fetch-segments-modelId', getSegmentsMetaUsingParentModel)
router.post('/save-segment-data', saveSegmentData);
router.post('/saveAudienceCreateTable', saveAudienceCreateTable);
router.post('/edit-audience-signals', editAudienceDataTable)
router.post('/getAllAudience', getAllAudience);
router.post('/getAudienceData', getAudienceData);
router.post('/stats', getAudienceAndSegmentStats);
router.post('/segment-table-data', getSegmentTableData);
router.post('/training-data', (req, res, next) => {
    const originalJson = res.json;
  
    res.json = function (body) {
      if (res.statusCode !== 200) {
        logToCloudWatchLogs(
          'error',
          `Error Response (status ${res.statusCode})`,
          body,
          'audience_module'
        );
      }
      return originalJson.call(this, body);
    };
    next();
}, createTrainingData);
router.post('/sf-push', syncToSalesforce);
router.post('/notify-mail', sendStatusNotification);
router.post('/picklist-values', getSalesforcePicklistValues);
router.post('/update-audience-meta', updateAudienceMetaData);
router.post('/segment-table-fields', getSegmentFields);
router.post('/push-segment-to-mailchimp', pushSegmentToMailchimp);
export default router;
