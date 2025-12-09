import catchAsync from "../utils/catchAsync.js";

const isGTMSuperAdmin = catchAsync((req, res, next) => {
  // // Extract token from the Authorization header
  // const authHeader = req.headers['authorization'];
  // const token = authHeader && authHeader.split(' ')[1];

  // if (!token) {
  //   throw new ApiError(httpStatus.UNAUTHORIZED, 'Missing Token');
  // }

  // // Verify the token
  // jwt.verify(token, environment.jwtSecretKey, (err, adminUser) => {
  //   if (err) {
  //     throw new ApiError(httpStatus.FORBIDDEN, 'Invalid token');
  //   }
  //   // Attach user information to the request object
  //   req.superAdminUser = adminUser;

  //   // Call the next middleware or route handler
  //   next();
  // });
  // Bypass as of now on as super admin authentication flow is yet to be added
  next();
});

export default isGTMSuperAdmin;
