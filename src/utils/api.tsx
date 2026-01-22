import axios from 'axios'
import handleApiError from './apiError.tsx'
import extractTokenFromResponse from './tokenHandling.tsx'
import {
  storedCookie,
  getStoredCookie,
  deleteStoredCookie

} from './storedCookie.tsx'
// Create axios instance with base configuration

const api = axios.create({
  baseURL: `http://127.0.0.1:8000/api/v1`,
  withCredentials: true


});

api.interceptors.request.use(
  async (config) => {
    config.headers.authcookie = await getStoredCookie('token')

    return config;
  },
  (error) => {
    return Promise.reject(error)

  }
)

// Response interceptor for global error handling
api.interceptors.response.use(
  (response) => {
    const cookies = extractTokenFromResponse(response)
    if (cookies) {
      storedCookie(cookies)
    }
    // console.log(response)
    return response
  },
  (error) => {
console.log({...error})
    const errorInfo = handleApiError(error)

    error.errorInfo = errorInfo
    return Promise.reject(error);
  }
);






export default api;