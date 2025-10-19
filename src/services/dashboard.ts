import api, { handleApiError } from "./api";
import { DashboardStats, ChitDashboard } from "../types/api";

export const dashboardService = {
  getOrganizerDashboard: async (): Promise<DashboardStats> => {
    try {
      const response = await api.get("/api/dashboard/organizer/");
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  getChitDashboard: async (chitId: number): Promise<ChitDashboard> => {
    try {
      const response = await api.get(`/api/dashboard/chit/${chitId}/`);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  getCurrentMonthDetails: async (chitId: number): Promise<any> => {
    try {
      const response = await api.get(
        `/api/dashboard/chit/${chitId}/current-month/`
      );
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  getMemberHistory: async (
    chitId: number,
    memberId: number,
    memberType: "verified" | "external"
  ): Promise<any> => {
    try {
      const response = await api.get(
        `/api/dashboard/chit/${chitId}/member-history/?member_id=${memberId}&member_type=${memberType}`
      );
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  checkLiftEligibility: async (
    chitId: number,
    memberId: number,
    memberType: "verified" | "external"
  ): Promise<any> => {
    try {
      const response = await api.get(
        `/api/dashboard/chit/${chitId}/check-eligibility/?member_id=${memberId}&member_type=${memberType}`
      );
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  validateChitCompletion: async (chitId: number): Promise<any> => {
    try {
      const response = await api.get(`/api/dashboard/chit/${chitId}/validate/`);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  getMonthlyReport: async (chitId: number): Promise<any> => {
    try {
      const response = await api.get(
        `/api/dashboard/chit/${chitId}/monthly-report/`
      );
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  getPaymentReminders: async (chitId: number): Promise<any> => {
    try {
      const response = await api.get(
        `/api/dashboard/chit/${chitId}/payment-reminders/`
      );
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },
};
