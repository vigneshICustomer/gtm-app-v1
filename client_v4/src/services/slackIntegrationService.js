import { Client } from './Client.js'

export const getSlackToken = async (formdata) => {
    try {
      return await Client.post('/slackIntegration/getSlackToken', formdata);
    } catch(error){
      return error;
    }
}

export const deleteSlackIntegration = async (formdata) => {
  try {
    return await Client.post('/slackIntegration/removeNonTeamMembers', formdata);
  } catch(error){
    return error;
  }
}

export const createSlackChannel = async (formdata) => {
  try {
    return await Client.post('/slackIntegration/createSlack', formdata);
  } catch(error){
    return error;
  }
}

export const getSlackStatus = async () => {
  try {
    return await Client.get('/slackIntegration/getSlackStatus');
  } catch(error){
    return error;
  }
}

export const sendSlackNotification = async (formdata) => {
  try {
    return await Client.post('/slackIntegration/sendNotification', formdata);
  } catch(error){
    return error;
  }
}