import express from "express";
import { createNewChat, deleteChat, downloadRecords, getChatConversation, getChats, getRecordsForUser, saveQA, updateChatName, getRecords, searchFiltersResult, fetchDistinctCountry, fetchDistinctIndustry, fetchDistinctTechnology } from '../controllers/get_a_sample_controller.js';
import rateLimit from "../middlewares/rateLimit.js";
import updateLimit from "../middlewares/updateLimit.js";
const router = express.Router();

router.post('/fetchRecords', getRecordsForUser);
router.get('/downloadRecords', downloadRecords);
router.get('/chatConversation/:user_id/:chat_id', getChatConversation);
router.get('/chats/:id', getChats);
router.post('/createNewChat', createNewChat);
router.post('/updateChatName', updateChatName);
router.post('/saveQA', updateLimit, saveQA);
router.post('/deleteChat', deleteChat);
router.post('/getRecords',rateLimit, getRecords);
router.post('/searchFiltersResult', searchFiltersResult);
router.post('/fetchDistinctCountry', fetchDistinctCountry);
router.post('/fetchDistinctIndustry', fetchDistinctIndustry);
router.post('/fetchDistinctTechnology', fetchDistinctTechnology);


export default router