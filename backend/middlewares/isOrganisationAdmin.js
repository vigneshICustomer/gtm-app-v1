import httpStatus from "http-status";
import ApiError from "../utils/ApiError.js";
import catchAsync from "../utils/catchAsync.js";

const isOrganisationAdmin = catchAsync((req, res, next) => {
  if (!req.user) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "Access denied");
  }

  if (!req.user.organisation_id) {
    throw new ApiError(
      httpStatus.UNAUTHORIZED,
      "No organisation found for this user"
    );
  }

  if (!req.user.is_super_admin && req.user.role !== "Admin") {
    throw new ApiError(
      httpStatus.UNAUTHORIZED,
      "Only organisation admin can perform this action"
    );
  }
  next();
});

export default isOrganisationAdmin;
