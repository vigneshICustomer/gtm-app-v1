import express from "express";
import validate from "../middlewares/validate.js";
import { workspaceValidation } from "../validations/index.js";
import {
  createWorkspace,
  addUserToWorkspace,
  getWorkspaceUsers,
  getWorkspaceRoles,
  createCustomRole,
  updateWorkspaceUserRole,
  getUserDetails,
  updateCustomeRole,
  getUserAllocatedWorkspaces,
  getWorkspaceResourceAndPermissions,
  createInstance,
  getUserWorkspaces,
  getOrgWorkspaces
} from "../controllers/workspace.js";
import isOrganisationAdmin from "../middlewares/isOrganisationAdmin.js";
import hasPermissions from "../middlewares/hasPermissions.js";
import { USER_PERMISSIONS } from "../constants/workspace.js";

const router = express.Router();

router
  .route("/:workspace_id/resources")
  .get(
    hasPermissions([USER_PERMISSIONS.WORKSPACE_SETTINGS.ROLES]),
    getWorkspaceResourceAndPermissions
  );

router
  .route("/:workspace_id/user")
  .post(
    hasPermissions([USER_PERMISSIONS.WORKSPACE_SETTINGS.USERS]),
    validate(workspaceValidation.addWorkspaceUser),
    addUserToWorkspace
  )
  .get(getUserDetails)
  .patch(
    hasPermissions([
      USER_PERMISSIONS.WORKSPACE_SETTINGS.USERS,
      USER_PERMISSIONS.WORKSPACE_SETTINGS.ROLES,
    ]),
    validate(workspaceValidation.updateUserRole),
    updateWorkspaceUserRole
  );

router
  .route("/:workspace_id/users")
  .get(
    hasPermissions([USER_PERMISSIONS.WORKSPACE_SETTINGS.USERS]),
    validate(workspaceValidation.getWorkspaceUsers),
    getWorkspaceUsers
  );

router
  .route("/:workspace_id/roles")
  .get(
    hasPermissions([USER_PERMISSIONS.WORKSPACE_SETTINGS.ROLES]),
    getWorkspaceRoles
  )
  .post(
    hasPermissions([USER_PERMISSIONS.WORKSPACE_SETTINGS.ROLES]),
    validate(workspaceValidation.createCustomRole),
    createCustomRole
  );

router
  .route("/:workspace_id/roles/:role_id")
  .patch(
    hasPermissions([USER_PERMISSIONS.WORKSPACE_SETTINGS.ROLES]),
    validate(workspaceValidation.updateCustomeRole),
    updateCustomeRole
  );

router.post(
  "/create",
  isOrganisationAdmin,
  validate(workspaceValidation.createWorkspace),
  createWorkspace
);
router.post(
  "/createInstance",
  createInstance
);
router.post(
  "/getUserWorkspaces",
  getUserWorkspaces
);
router.post(
  "/getOrgWorkspaces",
  getOrgWorkspaces
);

router.route("/list").get(getUserAllocatedWorkspaces);

export default router;
