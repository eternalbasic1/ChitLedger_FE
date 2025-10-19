import axios, { AxiosResponse, AxiosError } from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_CONFIG } from "../utils/constants";

const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as any;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = await AsyncStorage.getItem("refresh_token");
        if (refreshToken) {
          const response = await axios.post(
            `${API_CONFIG.BASE_URL}auth/refresh/`,
            {
              refresh: refreshToken,
            }
          );

          const { access } = response.data;
          await AsyncStorage.setItem("access_token", access);

          originalRequest.headers.Authorization = `Bearer ${access}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        await AsyncStorage.multiRemove([
          "access_token",
          "refresh_token",
          "user_data",
        ]);
        // Navigate to login screen
      }
    }

    return Promise.reject(error);
  }
);

export default api;

export const handleApiError = (error: any) => {
  if (error.response?.data) {
    return {
      message: error.response.data.message || "An error occurred",
      status: error.response.status,
      errors: error.response.data.errors || {},
    };
  }

  return {
    message: error.message || "Network error occurred",
    status: 0,
    errors: {},
  };
};
