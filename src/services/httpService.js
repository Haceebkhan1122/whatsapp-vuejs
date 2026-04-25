import axios from 'axios'
import Cookies from 'js-cookie'

const BASE_URL = import.meta.env.VITE_BASE_URL

// API INSTANCE FOR V3
const API = axios.create({
  baseURL: `${BASE_URL}`,
  timeout: 60000
});

API.interceptors.request.use(
  (config) => {
    try {
      const token = Cookies.get('authToken');
      const lang = Cookies.get('lang');
      if (token) {
        config.headers['Authorization'] = token;
      }
      config.headers['platform'] = 'web';

      // config.headers['locale'] = 1;
    } catch (error) {
      console.error('Error setting headers:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

API.interceptors.response.use(
  (response) => {
    return response;
  },
  
  async (error) => {
    const { response } = error;

    if (error?.response?.status == 401 || error?.response?.status == 403) {
      const Authorization = Cookies.get('authToken');
      // toast.error('Login expired, redirecting...');
      if (Authorization) {
        Cookies.remove('authToken');
        Cookies.remove('authToken', { domain: '.merisehat.pk' });
      }
      setTimeout(() => {
        window.location.href = "/login";
      }, 5000);
    }

    if (response?.message === 'Network Error') {
      // toast.error(response?.data?.message);
    }

    const apiResponse = response ? response : Promise.reject(error);

    return apiResponse;
  }
);

export default API
