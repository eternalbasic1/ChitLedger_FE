import api, { handleApiError } from "./api";

export interface DashboardStats {
  total_chits: number;
  chits: Array<{
    chit_id: number;
    title: string;
    total_amount: string;
    start_date: string;
    duration_months: number;
    current_month: number | null;
    total_members: number;
    pending_payments_count: number;
    current_month_summary: any;
  }>;
}

export interface ChitDashboard {
  chit_id: number;
  title: string;
  organizer: {
    name: string;
    phone: string;
  };
  total_slots: number;
  used_slots: number;
  available_slots: number;
  total_amount: string;
  lift_amount: string;
  start_date: string;
  duration_months: number;
  current_month: number | null;
  current_month_summary: any;
  members: Array<{
    id: number;
    type: "verified" | "external";
    name: string;
    phone_number: string;
    slot_count: number;
    is_organizer: boolean;
    joined_date: string;
  }>;
  schedules: Array<{
    month_number: number;
    lift_amount: string;
    no_lift_amount: string;
    is_lifted: boolean;
    lifter_name: string | null;
  }>;
}

export interface MonthlyReport {
  chit_id: number;
  title: string;
  total_months: number;
  monthly_reports: Array<{
    month_number: number;
    lift_amount: string;
    no_lift_amount: string;
    total_expected: string;
    total_collected: string;
    balance: string;
    paid_count: number;
    pending_count: number;
    late_count: number;
    lifter: {
      name: string;
      type: string;
    } | null;
  }>;
}

export interface MemberHistory {
  member_id: string;
  member_type: string;
  payment_history: Array<{
    month_number: number;
    amount_paid: string;
    status: string;
    payment_date: string;
    is_lifter: boolean;
  }>;
}

export interface LiftEligibility {
  can_lift: boolean;
  reason: string;
}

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
  ): Promise<MemberHistory> => {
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

  validateChitCompletion: async (chitId: number): Promise<any> => {
    try {
      const response = await api.get(`/api/dashboard/chit/${chitId}/validate/`);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  getMonthlyReport: async (chitId: number): Promise<MonthlyReport> => {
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
