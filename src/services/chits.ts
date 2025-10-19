import api, { handleApiError } from "./api";
import {
  Chit,
  CreateChitRequest,
  ExternalMember,
  ChitSchedule,
} from "../types/api";

export const chitService = {
  getChits: async (): Promise<Chit[]> => {
    try {
      const response = await api.get("/api/chits/");
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  getChitById: async (id: number): Promise<Chit> => {
    try {
      const response = await api.get(`/api/chits/${id}/`);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  createChit: async (chitData: CreateChitRequest): Promise<Chit> => {
    try {
      const response = await api.post("/api/chits/", chitData);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  updateChit: async (
    id: number,
    chitData: Partial<CreateChitRequest>
  ): Promise<Chit> => {
    try {
      const response = await api.put(`/api/chits/${id}/`, chitData);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  deleteChit: async (id: number): Promise<void> => {
    try {
      await api.delete(`/api/chits/${id}/`);
    } catch (error) {
      throw handleApiError(error);
    }
  },

  addExternalMember: async (
    chitId: number,
    memberData: Omit<ExternalMember, "id" | "chit" | "created_at">
  ): Promise<ExternalMember> => {
    try {
      const response = await api.post(
        `/api/chits/${chitId}/add-external-member/`,
        memberData
      );
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  getChitMembers: async (
    chitId: number
  ): Promise<{
    verified_members: any[];
    external_members: ExternalMember[];
  }> => {
    try {
      const response = await api.get(`/api/chits/${chitId}/members/`);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  getChitSchedules: async (chitId: number): Promise<ChitSchedule[]> => {
    try {
      const response = await api.get(`/api/chits/${chitId}/schedules/`);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  updateScheduleAmount: async (
    scheduleId: number,
    noLiftAmount: string
  ): Promise<ChitSchedule> => {
    try {
      const response = await api.patch(
        `/api/schedules/${scheduleId}/update-month/`,
        {
          no_lift_amount: noLiftAmount,
        }
      );
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  assignLifter: async (
    scheduleId: number,
    memberType: "verified" | "external",
    memberId: number
  ): Promise<ChitSchedule> => {
    try {
      const response = await api.post(
        `/api/schedules/${scheduleId}/assign-lifter/`,
        {
          member_type: memberType,
          member_id: memberId,
        }
      );
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },
};
