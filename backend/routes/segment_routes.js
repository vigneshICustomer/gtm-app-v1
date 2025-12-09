import express from 'express';
import bodyParser from 'body-parser';
import { getSegmentGridData, getTechStackValues, getColumnFilterValues, saveSegmentData, getSegmentFilerCriteria, saveUserFilter, getUserFilters, deleteUserFilter } from '../controllers/segment_controller.js';

const router = express.Router();

// Parse URL-encoded bodies
router.use(bodyParser.urlencoded({ extended: true }));

// Parse JSON bodies
router.use(bodyParser.json());

// Grid data endpoint with server-side operations
router.post('/grid-data', (req, res, next) => {
  console.log('Received grid-data request:', {
    body: req.body,
    contentType: req.headers['content-type']
  });
  next();
}, getSegmentGridData);

// Get unique values for tech stack filter
router.post('/tech-stack-values', (req, res, next) => {
  console.log('Received tech-stack-values request:', {
    body: req.body,
    contentType: req.headers['content-type']
  });
  next();
}, getTechStackValues);

// Get unique values for column filters
router.post('/column-filter-values', (req, res, next) => {
  console.log('Received column-filter-values request:', {
    body: req.body,
    contentType: req.headers['content-type']
  });
  next();
}, getColumnFilterValues);

// Save Segment Data
router.post('/save-segment-data', saveSegmentData)
router.post('/segment-filter-criteria', getSegmentFilerCriteria)

// User Saved Filters for Segment
router.post('/filters', saveUserFilter);
router.get('/filters', getUserFilters);
router.delete('/filters/:filter_id', deleteUserFilter);

// Export the router
export default router;

// Log any errors
router.use((err, req, res, next) => {
  console.error('Segment route error:', err);
  res.status(500).json({
    error: 'Internal server error',
    details: err.message
  });
});
