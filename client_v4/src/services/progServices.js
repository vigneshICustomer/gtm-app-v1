import { Client } from './Client.js'

export const startProgAgent = async (formdata) => {
  try {
    return await Client.post('/prog/startAgent', formdata);
  } catch(error){
    return error;
  }
}