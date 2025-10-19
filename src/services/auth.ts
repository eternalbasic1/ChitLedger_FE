import api, { handleApiError } from "./api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LoginRequest, SignupRequest, AuthTokens, User } from "../types/api";

export const authService = {
  login: async (
    credentials: LoginRequest
  ): Promise<{ tokens: AuthTokens; user: User }> => {
    try {
      const response = await api.post("/auth/signin/", credentials);

      const { access, refresh, user } = response.data;

      // Store tokens and user data
      await AsyncStorage.multiSet([
        ["access_token", access],
        ["refresh_token", refresh],
        ["user_data", JSON.stringify(user)],
      ]);

      return { tokens: { access, refresh }, user };
    } catch (error) {
      throw handleApiError(error);
    }
  },

  signup: async (
    userData: SignupRequest
  ): Promise<{ tokens: AuthTokens; user: User }> => {
    try {
      const response = await api.post("/auth/signup/", userData);

      const { access, refresh, user } = response.data;

      await AsyncStorage.multiSet([
        ["access_token", access],
        ["refresh_token", refresh],
        ["user_data", JSON.stringify(user)],
      ]);

      return { tokens: { access, refresh }, user };
    } catch (error) {
      throw handleApiError(error);
    }
  },

  logout: async (): Promise<void> => {
    try {
      await AsyncStorage.multiRemove([
        "access_token",
        "refresh_token",
        "user_data",
      ]);
    } catch (error) {
      console.error("Logout error:", error);
    }
  },

  getCurrentUser: async (): Promise<User | null> => {
    try {
      const userData = await AsyncStorage.getItem("user_data");
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      return null;
    }
  },

  checkAuthStatus: async (): Promise<boolean> => {
    try {
      const token = await AsyncStorage.getItem("access_token");
      if (!token) return false;

      const response = await api.get("/auth/authcheck/");
      return response.status === 200;
    } catch (error) {
      return false;
    }
  },

  forgotPassword: async (phoneNumber: string): Promise<{ message: string }> => {
    try {
      const response = await api.post("/auth/forgotpassword/", {
        phone_number: phoneNumber,
      });
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },
};
