import { Client } from './Client.js'

// BuildYourICP
export const integrationStatus = async (formdata) => {
    try {
      return await Client.post('/integration/integrationStatus', formdata);
    } catch(error){
      return error;
    }
}
export const getAllIntegrations = async (formdata) => {
  try {
    return await Client.post('/integration/integrationList', formdata);
  } catch(error){
    return error;
  }
}
export const saveMailchimpToken = async (formdata) => {
  try {
    return await Client.post('/integration/saveMailchimpToken', formdata);
  } catch(error){
    return error;
  }
}
export const mailChimpStatus = async (formdata) => {
  try {
    return await Client.post('/integration/mailChimpStatus', formdata);
  } catch(error){
    return error;
  }
}

export const getMailChimpAudience = async (formdata) => {
  try {
    return await Client.post('/integration/getMailChimpAudience', formdata);
  } catch(error){
    return error;
  }
}

export const pushToMailChimp = async (formdata) => {
  try {
    return await Client.post('/integration/pushToMailChimp', formdata);
  } catch(error){
    return error;
  }
}

