import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { scheduleService } from "../services/schedules";

export const useSchedules = () => {
  return useQuery({
    queryKey: ["schedules"],
    queryFn: scheduleService.getSchedules,
  });
};

export const useSchedule = (scheduleId: number) => {
  return useQuery({
    queryKey: ["schedule", scheduleId],
    queryFn: () => scheduleService.getScheduleById(scheduleId),
    enabled: !!scheduleId,
  });
};

export const useChitSchedules = (chitId: number) => {
  return useQuery({
    queryKey: ["chitSchedules", chitId],
    queryFn: () => scheduleService.getChitSchedules(chitId),
    enabled: !!chitId,
  });
};

export const useUpdateMonth = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      scheduleId,
      data,
    }: {
      scheduleId: number;
      data: { no_lift_amount: string };
    }) => scheduleService.updateMonth(scheduleId, data),
    onSuccess: (_, { scheduleId }) => {
      queryClient.invalidateQueries({ queryKey: ["schedules"] });
      queryClient.invalidateQueries({ queryKey: ["schedule", scheduleId] });
      queryClient.invalidateQueries({ queryKey: ["chitSchedules"] });
      queryClient.invalidateQueries({ queryKey: ["chitDashboard"] });
    },
  });
};

export const useAssignLifter = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      scheduleId,
      data,
    }: {
      scheduleId: number;
      data: { member_type: "verified" | "external"; member_id: number };
    }) => scheduleService.assignLifter(scheduleId, data),
    onSuccess: (_, { scheduleId }) => {
      queryClient.invalidateQueries({ queryKey: ["schedules"] });
      queryClient.invalidateQueries({ queryKey: ["schedule", scheduleId] });
      queryClient.invalidateQueries({ queryKey: ["chitSchedules"] });
      queryClient.invalidateQueries({ queryKey: ["chitDashboard"] });
    },
  });
};

// Note: useLiftEligibility hook removed to avoid Rules of Hooks violation
// Use scheduleService.checkLiftEligibility directly in components instead
