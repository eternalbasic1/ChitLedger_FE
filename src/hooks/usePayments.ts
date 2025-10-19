import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  paymentService,
  CreatePaymentRequest,
  BulkPaymentUpdate,
} from "../services/payments";

export const usePayments = () => {
  const queryClient = useQueryClient();

  const paymentsQuery = useQuery({
    queryKey: ["payments"],
    queryFn: paymentService.getPayments,
  });

  const createPaymentMutation = useMutation({
    mutationFn: paymentService.createPayment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["payments"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });

  const updatePaymentStatusMutation = useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: number;
      status: "paid" | "pending" | "late";
    }) => paymentService.updatePaymentStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["payments"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });

  const bulkUpdatePaymentsMutation = useMutation({
    mutationFn: ({
      chitId,
      updates,
    }: {
      chitId: number;
      updates: BulkPaymentUpdate[];
    }) => paymentService.bulkUpdatePayments(chitId, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["payments"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });

  return {
    payments: paymentsQuery.data || [],
    paymentsLoading: paymentsQuery.isLoading,
    paymentsError: paymentsQuery.error,
    refetch: paymentsQuery.refetch,
    createPayment: createPaymentMutation.mutateAsync,
    updatePaymentStatus: updatePaymentStatusMutation.mutateAsync,
    bulkUpdatePayments: bulkUpdatePaymentsMutation.mutateAsync,
    createLoading: createPaymentMutation.isPending,
    updateLoading: updatePaymentStatusMutation.isPending,
    bulkUpdateLoading: bulkUpdatePaymentsMutation.isPending,
  };
};

export const usePaymentsByChit = (chitId: number) => {
  return useQuery({
    queryKey: ["payments", "chit", chitId],
    queryFn: () => paymentService.getPaymentsByChit(chitId),
    enabled: !!chitId,
  });
};

export const usePaymentsByMonth = (chitId: number, monthNumber: number) => {
  return useQuery({
    queryKey: ["payments", "month", chitId, monthNumber],
    queryFn: () => paymentService.getPaymentsByMonth(chitId, monthNumber),
    enabled: !!chitId && !!monthNumber,
  });
};
