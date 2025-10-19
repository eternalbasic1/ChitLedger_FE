import api, { handleApiError } from "./api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LoginRequest, SignupRequest, AuthTokens, User } from "../types/api";

export const authService = {
  login: async (
    credentials: LoginRequest
  ): Promise<{ tokens: AuthTokens; user: User }> => {
    try {
      const response = await api.post("/api/signin/", credentials);

      console.log("Login response:", response.data);

      const { access, refresh, name, user_id } = response.data;

      // Create user object from response
      const user: User = {
        user_id: user_id || "temp_id",
        phone_number: credentials.phone_number,
        name: name || "User",
        is_verified: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      // Store tokens and user data
      await AsyncStorage.multiSet([
        ["access_token", access],
        ["refresh_token", refresh],
        ["user_data", JSON.stringify(user)],
      ]);

      console.log("Login successful, tokens stored");

      return { tokens: { access, refresh }, user };
    } catch (error) {
      throw handleApiError(error);
    }
  },

  signup: async (
    userData: SignupRequest & { idToken: string }
  ): Promise<{ tokens: AuthTokens; user: User }> => {
    try {
      const response = await api.post("/api/signup/", {
        idToken: userData.idToken,
        name: userData.name,
        password: userData.password,
        phoneNumber: userData.phone_number,
      });

      console.log("Signup response:", response.data);

      // Handle different response structures from backend
      const { access, refresh, user, access_token, refresh_token, user_data } =
        response.data;

      // Create user object from available data
      const userObj: User = user || {
        user_id: response.data.user_id || "temp_id",
        phone_number: userData.phone_number,
        name: userData.name,
        is_verified: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      // Get tokens from response (handle different field names)
      const accessToken = access || access_token;
      const refreshToken = refresh || refresh_token;

      // Only store tokens if they exist
      if (accessToken && refreshToken) {
        await AsyncStorage.multiSet([
          ["access_token", accessToken],
          ["refresh_token", refreshToken],
          ["user_data", JSON.stringify(userObj)],
        ]);
      } else {
        // If no tokens, just store user data
        await AsyncStorage.setItem("user_data", JSON.stringify(userObj));
        console.log("No tokens received from backend, user data stored");
      }

      return {
        tokens: {
          access: accessToken || "",
          refresh: refreshToken || "",
        },
        user: userObj,
      };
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

  forgotPassword: async (data: {
    idToken: string;
    phoneNumber: string;
    newPassword: string;
  }): Promise<{ message: string }> => {
    try {
      const response = await api.post("/api/forgotpassword/", {
        idToken: data.idToken,
        phoneNumber: data.phoneNumber,
        newPassword: data.newPassword,
      });

      console.log("Forgot password response:", response.data);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },
};
