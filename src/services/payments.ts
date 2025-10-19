import api, { handleApiError } from "./api";
import { Payment } from "../types/api";

export interface CreatePaymentRequest {
  external_member?: number;
  verified_member?: number;
  chit_schedule: number;
  month_number: number;
  amount_paid: string;
  status: "paid" | "pending" | "late";
}

export interface BulkPaymentUpdate {
  payment_id: number;
  status: "paid" | "pending" | "late";
}

export const paymentService = {
  getPayments: async (): Promise<Payment[]> => {
    try {
      const response = await api.get("/api/payments/");
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  getPaymentById: async (id: number): Promise<Payment> => {
    try {
      const response = await api.get(`/api/payments/${id}/`);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  createPayment: async (
    paymentData: CreatePaymentRequest
  ): Promise<Payment> => {
    try {
      const response = await api.post("/api/payments/", paymentData);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  updatePaymentStatus: async (
    id: number,
    status: "paid" | "pending" | "late"
  ): Promise<Payment> => {
    try {
      const response = await api.patch(`/api/payments/${id}/update-status/`, {
        status,
      });
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  getPaymentsByChit: async (chitId: number): Promise<Payment[]> => {
    try {
      const response = await api.get(
        `/api/payments/by-chit/?chit_id=${chitId}`
      );
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  getPaymentsByMonth: async (
    chitId: number,
    monthNumber: number
  ): Promise<Payment[]> => {
    try {
      const response = await api.get(
        `/api/payments/by-month/?chit_id=${chitId}&month_number=${monthNumber}`
      );
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  bulkUpdatePayments: async (
    chitId: number,
    updates: BulkPaymentUpdate[]
  ): Promise<{ message: string; updated_count: number }> => {
    try {
      const response = await api.post(
        `/api/dashboard/chit/${chitId}/bulk-payment-update/`,
        { updates }
      );
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },
};
