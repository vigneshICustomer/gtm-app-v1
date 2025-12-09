import express from "express";
import { forgotPassword, googleRegister, googleRegisterJWT, login, register, resetPassword, verifyUser, changeUserType, leadsUpdate, bioOracleEmailTrigger, loginJWT, userStatus, SendChatReportEmailTrigger, enrichmentUpdate, getInviteData, logout, googleLoginJWT } from '../controllers/users_controller.js';
import { limiter } from "../middlewares/reqLimit.js";
import { checkAuthToken } from "../middlewares/checkAuthToken.js";
import { checkRequests } from "../middlewares/account_locking.js";

const router = express.Router();

router.post('/login', login);
router.post('/googleRegister', googleRegister);
router.post('/register', register);
router.post('/verifyUser', verifyUser);
router.post('/forgotPassword',limiter, forgotPassword);
router.post('/resetPassword', resetPassword);
router.post('/changeUserType', changeUserType);
router.post('/leadsUpdate', leadsUpdate);
router.post('/bioOracleEmailTrigger', bioOracleEmailTrigger);
router.post('/loginJWT', checkRequests, loginJWT);
router.post('/googleRegisterJWT', googleRegisterJWT);
router.post('/googleLoginJWT', googleLoginJWT)
router.post('/userStatus', userStatus);
router.post('/sendChatReportTrigger', SendChatReportEmailTrigger);
router.post('/enrichmentUpdate', enrichmentUpdate);
router.post('/getInviteData', getInviteData);
router.post('/logout', logout)







export default router
