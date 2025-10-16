import axios from 'axios';

export const OPENTRIPMAP_CONFIG = {
  BASE_URL: 'https://api.opentripmap.com/0.1/en/places',
  API_KEY: '5ae2e3f221c38a28845f05b6f97af7a78d745d8bae51a05b1b02ef6f', 
  DEFAULT_RADIUS: 3000, 
  DEFAULT_LIMIT: 10,
  TIMEOUT: 10000, 
} as const;

// Create axios instance for OpenTripMap API
export const openTripMapApi = axios.create({
  baseURL: OPENTRIPMAP_CONFIG.BASE_URL,
  timeout: OPENTRIPMAP_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

openTripMapApi.interceptors.request.use(
  (config) => {
    config.params = {
      ...config.params,
      apikey: OPENTRIPMAP_CONFIG.API_KEY,
    };
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

openTripMapApi.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('OpenTripMap API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);
