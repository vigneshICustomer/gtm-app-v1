import express from "express";
import { getChatResponse, getChatHistory, getTalkableResponse, ragQuery, addFileSession, uploadCSVinDB, sendMessageToUser, checkEnrichStatus, downloadCSV, startEnrichment, getGenericResponse, handleFeedback, getAsyncData, uploadToS3, saveFile, starChat, getAsyncDataForVanna, listFiles, downloadFiles, editChatName, sendShareDataEmail } from "../controllers/chat_controller.js";
import { getAPIkey } from "../middlewares/checkAuthToken.js";
const router = express.Router();

router.post('/getChatResponse', getChatResponse);
router.post('/getTalkableResponse', getTalkableResponse);
router.post('/getChatHistory', getChatHistory);
router.post('/ragQuery', ragQuery);
router.post('/addFileSession', addFileSession);
router.post('/uploadCSVinDB', uploadCSVinDB);
router.post("/sendMessageToUser", sendMessageToUser);
router.post("/checkEnrichStatus", checkEnrichStatus);
router.post("/downloadCSV", downloadCSV);
router.post("/startEnrichment", startEnrichment);
router.post("/getGenericResponse", getAPIkey,  getGenericResponse);
router.post("/handleFeedback", handleFeedback);
router.post("/getAsyncData", getAsyncData);
router.post("/getAsyncDataVanna", getAsyncDataForVanna);
router.post("/uploadToS3", uploadToS3);
router.post("/saveFile", saveFile)
router.post("/starChat", starChat)
router.post("/editChatName", editChatName)
router.post("/listFiles", listFiles)
router.post("/downloadFiles", downloadFiles)
router.post("/sendShareDataEmail", sendShareDataEmail)



export default router;