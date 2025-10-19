export interface User {
  user_id: string;
  phone_number: string;
  name: string;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface LoginRequest {
  phone_number: string;
  password: string;
}

export interface SignupRequest {
  phone_number: string;
  name: string;
  password: string;
  confirm_password: string;
}

export interface ExternalMemberData {
  phone_number: string;
  name: string;
  slot_count: number;
  is_organizer: boolean;
}

export interface CreateChitRequest {
  title: string;
  total_slots: number;
  total_amount: string;
  lift_amount: string;
  start_date: string;
  duration_months: number;
  external_members_data: ExternalMemberData[];
}

export interface Chit {
  chit_id: number;
  title: string;
  total_slots: number;
  total_amount: string;
  lift_amount: string;
  no_lift_amount?: string;
  start_date: string;
  duration_months: number;
  organizer_name: string;
  member_count: number;
  status?: "active" | "completed" | "cancelled";
  created_at: string;
  current_month?: number;
}

export interface ExternalMember {
  id: number;
  phone_number: string;
  name: string;
  slot_count: number;
  is_organizer: boolean;
  chit: number;
  created_at: string;
}

export interface ChitSchedule {
  id: number;
  chit: number;
  month_number: number;
  due_date: string;
  no_lift_amount: string;
  lifter_type: "verified" | "external" | null;
  lifter_id: number | null;
  lifter_name: string | null;
  status: "pending" | "completed";
  created_at: string;
}

export interface Payment {
  id: number;
  chit_schedule: number;
  verified_member: number | null;
  external_member: number | null;
  month_number: number;
  amount_paid: string;
  status: "paid" | "pending" | "late";
  payment_date: string | null;
  created_at: string;
  member_name: string;
  member_type: "verified" | "external";
}

export interface DashboardStats {
  total_chits: number;
  total_value: string;
  pending_payments: number;
  collection_rate: number;
  active_chits: number;
}

export interface ChitDashboard {
  chit_details: Chit;
  payment_summary: {
    total_collected: string;
    pending_amount: string;
    collection_rate: number;
  };
  current_month_details: {
    month_number: number;
    due_date: string;
    lifter_assigned: boolean;
    lifter_name: string | null;
    pending_payments: number;
  };
  recent_payments: Payment[];
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
}

export interface ApiError {
  message: string;
  status: number;
  errors?: Record<string, string[]>;
}

export type PaymentStatus = "paid" | "pending" | "late";
export type MemberType = "verified" | "external";
export type ChitStatus = "active" | "completed" | "cancelled";
