import axios from 'axios';
import { Client } from './Client';

const API_BASE_URL = 'http://your-api-base-url'; // Replace with your actual API base URL

export const saveDraftData = async (draftData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/enrich-template/draft`, draftData);
    return response.data;
  } catch (error) {
    console.error('Error saving draft data:', error);
    throw error;
  }
};

export const loadDraftData = async (templateId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/enrich-template/draft/${templateId}`);
    return response.data;
  } catch (error) {
    console.error('Error loading draft data:', error);
    throw error;
  }
};

export const saveCompleteTemplate = async (templateData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/enrich-template/complete`, templateData);
    return response.data;
  } catch (error) {
    console.error('Error saving complete template:', error);
    throw error;
  }
};

export const deleteTemplate = async (formdata) => {
  try {
    return await Client.post('/enrichTemplate/deleteTemplate', formdata);
  } catch(error){
    console.error('Error deleting complete template:', error);
    throw error;
  }
};