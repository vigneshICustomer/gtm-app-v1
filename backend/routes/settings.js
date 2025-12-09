import express from "express";
import { updateOrganizations, getUserSetting, updateUser, updatePlan, inviteUser, uploadLogo ,readLogo, fetchModels, fetchCatalogue, updateMemberInvite, getInvitedMemberData, updateRole, saveOgraphFields, getOgraphFields, saveEnrichTemplate, getEnrichTemplateData, getUserApi, editEnrichTemplate } from "../controllers/setting_controller.js"; 
import { checkAuthToken } from "../middlewares/checkAuthToken.js";
import isOrganisationAdmin from "../middlewares/isOrganisationAdmin.js";
import { limiter } from "../middlewares/reqLimit.js";
import { fetchCatalog, fetchCatalogColumns } from "../controllers/catalog_controller.js";

const router = express.Router();

// Public routes (no auth required)
router.post('/readLogo', readLogo);

// Routes that require authentication
router.post('/getUserSetting', getUserSetting);
router.post('/getOgraphFields', getOgraphFields);
router.post('/getEnrichTemplateData', getEnrichTemplateData);
router.post('/getInvitedMemberData', getInvitedMemberData);
router.post('/editEnrichTemplateData', editEnrichTemplate)

// Routes that require authentication and self-check in controller
router.post('/updateUser', updateUser);

// Routes that require admin privileges
router.post('/updateOrganizations', isOrganisationAdmin, updateOrganizations);
router.post('/updatePlan', isOrganisationAdmin, updatePlan);
router.post('/inviteUser', isOrganisationAdmin, inviteUser);
router.post('/uploadLogo', isOrganisationAdmin, uploadLogo);
router.post('/fetchModels', isOrganisationAdmin, fetchModels);
router.post('/fetchCatalogue', isOrganisationAdmin, fetchCatalogue);
router.post('/v2/fetchCatalogue', isOrganisationAdmin, fetchCatalog);
router.post('/v2/fetchCatalogueColumns', isOrganisationAdmin, fetchCatalogColumns);
router.post('/saveOgraphFields', isOrganisationAdmin, saveOgraphFields);
router.post('/saveEnrichTemplate', saveEnrichTemplate);
router.post('/updateMemberInvite', isOrganisationAdmin, updateMemberInvite);
router.post('/updateRole', isOrganisationAdmin, updateRole);
router.post('/editEnrichTemplateData', editEnrichTemplate)
// API routes
router
  .route("/api")
  .post(checkAuthToken, updateRole)
  .get(checkAuthToken, getUserApi);


export default router
