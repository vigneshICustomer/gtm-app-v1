import axios from "axios";
import { RecoilRoot, useRecoilValue } from 'recoil';
import { getAuthToken } from '../store/atoms/AuthUserAtoms';

let currentToken = null;
let currentSessionToken = null;

export const setAxiosToken = (token) => {
    currentToken = token;
};

export const setAxiosSessionToken = (sessionToken) => {
    currentSessionToken = sessionToken;
};

export const clearTokens = () => {
    currentToken = null;
    currentSessionToken = null;
};

const injectToken = (config) => {
    if (config?.headers) {
        if (currentToken) {
            config.headers.Authorization = `Bearer ${currentToken}`;
        }
        if (currentSessionToken) {
            config.headers['Session-Token'] = currentSessionToken;
        }
    }
    return config;
};


const handleError = (error) => {
    const { status } = error;
    
    if ([401, 403].includes(status)) {
        // Clear tokens on auth errors
        clearTokens();
        window.location.href = '/login';
    }
    return Promise.reject(error);
};

const Client = axios.create({
  // baseURL:"https://app.gtmcopilot.com/api_v3/",
  baseURL: import.meta.env.VITE_BACKEND_URL || "http://app.gtmcopilot.com/api_v3/",
  headers: {
    "Content-Type": "multipart/form-data",
    "Accept": "application/json",
    // "Authorization": "Bearer ${token}"
    // "Authorization": "Bearer token"
  },
});

Client.interceptors.request.use(injectToken, error => Promise.reject(error));

/**
 * @todo 
 * Update the response interceptor to redirect on token invalidation 
 * right now for permission denied as well it gives 401 so we can't redirect to login always
 */

Client.interceptors.response.use(
  response => response,
  error => {
    const { response } = error;
    return handleError(response);
  }
);

export { Client };
