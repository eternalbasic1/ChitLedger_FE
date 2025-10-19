import api, { handleApiError } from "./api";

export interface Schedule {
  id: number;
  chit: number;
  month_number: number;
  lift_amount: string;
  no_lift_amount: string;
  lifted_by_membership: number | null;
  lifted_by_external: number | null;
  lifted_by_name: string | null;
  lifted_by_phone: string | null;
  lifted_by_type: string | null;
}

export interface UpdateMonthRequest {
  no_lift_amount: string;
}

export interface AssignLifterRequest {
  member_type: "verified" | "external";
  member_id: number;
}

export interface LiftEligibility {
  can_lift: boolean;
  reason: string;
}

export const scheduleService = {
  getSchedules: async (): Promise<Schedule[]> => {
    try {
      const response = await api.get("/api/schedules/");
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  getScheduleById: async (scheduleId: number): Promise<Schedule> => {
    try {
      const response = await api.get(`/api/schedules/${scheduleId}/`);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  getChitSchedules: async (chitId: number): Promise<Schedule[]> => {
    try {
      const response = await api.get(`/api/chits/${chitId}/schedules/`);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  updateMonth: async (
    scheduleId: number,
    data: UpdateMonthRequest
  ): Promise<Schedule> => {
    try {
      const response = await api.patch(
        `/api/schedules/${scheduleId}/update-month/`,
        data
      );
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  assignLifter: async (
    scheduleId: number,
    data: AssignLifterRequest
  ): Promise<Schedule> => {
    try {
      const response = await api.post(
        `/api/schedules/${scheduleId}/assign-lifter/`,
        data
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
  ): Promise<LiftEligibility> => {
    try {
      const response = await api.get(
        `/api/dashboard/chit/${chitId}/check-eligibility/?member_id=${memberId}&member_type=${memberType}`
      );
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },
};
