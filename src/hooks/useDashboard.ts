import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "../services/dashboard";

export const useDashboard = () => {
  const dashboardQuery = useQuery({
    queryKey: ["dashboard"],
    queryFn: dashboardService.getOrganizerDashboard,
  });

  return {
    dashboard: dashboardQuery.data,
    dashboardLoading: dashboardQuery.isLoading,
    dashboardError: dashboardQuery.error,
    refetch: dashboardQuery.refetch,
  };
};

export const useChitDashboard = (chitId: number) => {
  return useQuery({
    queryKey: ["chitDashboard", chitId],
    queryFn: () => dashboardService.getChitDashboard(chitId),
    enabled: !!chitId,
  });
};

export const useCurrentMonthDetails = (chitId: number) => {
  return useQuery({
    queryKey: ["currentMonth", chitId],
    queryFn: () => dashboardService.getCurrentMonthDetails(chitId),
    enabled: !!chitId,
  });
};

export const useMemberHistory = (
  chitId: number,
  memberId: number,
  memberType: "verified" | "external"
) => {
  return useQuery({
    queryKey: ["memberHistory", chitId, memberId, memberType],
    queryFn: () =>
      dashboardService.getMemberHistory(chitId, memberId, memberType),
    enabled: !!chitId && !!memberId && !!memberType,
  });
};

export const useLiftEligibility = (
  chitId: number,
  memberId: number,
  memberType: "verified" | "external"
) => {
  return useQuery({
    queryKey: ["liftEligibility", chitId, memberId, memberType],
    queryFn: () =>
      dashboardService.checkLiftEligibility(chitId, memberId, memberType),
    enabled: !!chitId && !!memberId && !!memberType,
  });
};

export const useMonthlyReport = (chitId: number) => {
  return useQuery({
    queryKey: ["monthlyReport", chitId],
    queryFn: () => dashboardService.getMonthlyReport(chitId),
    enabled: !!chitId,
  });
};

export const usePaymentReminders = (chitId: number) => {
  return useQuery({
    queryKey: ["paymentReminders", chitId],
    queryFn: () => dashboardService.getPaymentReminders(chitId),
    enabled: !!chitId,
  });
};
