import ApiError from "../utils/ApiError.js";
import httpStatus from "http-status";
import { checkPermissions } from "../utils/workspace.js";
import catchAsync from "../utils/catchAsync.js";

const hasPermissions = (permissions) =>
  catchAsync(async (req, res, next) => {
    const { workspace_id } = req.params;
    if (!workspace_id) {
      throw new ApiError(
        httpStatus.UNAUTHORIZED,
        "This request is only valid on workspaces"
      );
    }

    if (!req.user || !permissions.length) {
      throw new ApiError(httpStatus.UNAUTHORIZED, "Access Denied");
    }

    await checkPermissions(req.user.id, workspace_id, permissions);
    next();
  });

export default hasPermissions;
