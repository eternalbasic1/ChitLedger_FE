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
    console.log("API Request - URL:", config.url, "Token present:", !!token);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log(
        "Authorization header set:",
        `Bearer ${token.substring(0, 20)}...`
      );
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

    console.log(
      "API Response Error - Status:",
      error.response?.status,
      "URL:",
      originalRequest?.url
    );

    if (error.response?.status === 401 && !originalRequest._retry) {
      console.log("401 Unauthorized - token may be invalid or expired");
      originalRequest._retry = true;

      // For now, just clear tokens and let user re-login
      // TODO: Implement token refresh endpoint in Django backend
      console.log("Clearing tokens - user needs to re-login");
      await AsyncStorage.multiRemove([
        "access_token",
        "refresh_token",
        "user_data",
      ]);

      // You might want to navigate to login screen here
      // For now, just reject the error
    }

    return Promise.reject(error);
  }
);

export default api;

export const handleApiError = (error: any) => {
  console.error("API Error:", error);

  if (error.response?.data) {
    console.error("Response data:", error.response.data);
    return {
      message: error.response.data.message || "An error occurred",
      status: error.response.status,
      errors: error.response.data.errors || {},
    };
  }

  if (error.code === "ECONNREFUSED") {
    return {
      message:
        "Cannot connect to server. Please check if your Django server is running on http://192.168.1.8:8000",
      status: 0,
      errors: {},
    };
  }

  if (
    error.code === "NETWORK_ERROR" ||
    error.message?.includes("Network Error")
  ) {
    return {
      message:
        "Network error. Please check your internet connection and server status.",
      status: 0,
      errors: {},
    };
  }

  return {
    message: error.message || "Network error occurred",
    status: 0,
    errors: {},
  };
};
