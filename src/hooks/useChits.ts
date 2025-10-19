import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { chitService } from "../services/chits";
import { CreateChitRequest, ExternalMember } from "../types/api";

export const useChits = () => {
  const queryClient = useQueryClient();

  const chitsQuery = useQuery({
    queryKey: ["chits"],
    queryFn: chitService.getChits,
  });

  const createChitMutation = useMutation({
    mutationFn: chitService.createChit,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chits"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });

  const updateChitMutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: Partial<CreateChitRequest>;
    }) => chitService.updateChit(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["chits"] });
      queryClient.invalidateQueries({ queryKey: ["chit", id] });
    },
  });

  const deleteChitMutation = useMutation({
    mutationFn: chitService.deleteChit,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chits"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });

  const addExternalMemberMutation = useMutation({
    mutationFn: ({
      chitId,
      memberData,
    }: {
      chitId: number;
      memberData: Omit<ExternalMember, "id" | "chit" | "created_at">;
    }) => chitService.addExternalMember(chitId, memberData),
    onSuccess: (_, { chitId }) => {
      queryClient.invalidateQueries({ queryKey: ["chitMembers", chitId] });
    },
  });

  return {
    chits: chitsQuery.data || [],
    chitsLoading: chitsQuery.isLoading,
    chitsError: chitsQuery.error,
    refetch: chitsQuery.refetch,
    createChit: createChitMutation.mutateAsync,
    updateChit: updateChitMutation.mutateAsync,
    deleteChit: deleteChitMutation.mutateAsync,
    addExternalMember: addExternalMemberMutation.mutateAsync,
    createLoading: createChitMutation.isPending,
    updateLoading: updateChitMutation.isPending,
    deleteLoading: deleteChitMutation.isPending,
    addMemberLoading: addExternalMemberMutation.isPending,
  };
};

export const useChitDetails = (chitId: number) => {
  return useQuery({
    queryKey: ["chit", chitId],
    queryFn: () => chitService.getChitById(chitId),
    enabled: !!chitId,
  });
};

export const useChitMembers = (chitId: number) => {
  return useQuery({
    queryKey: ["chitMembers", chitId],
    queryFn: () => chitService.getChitMembers(chitId),
    enabled: !!chitId,
  });
};

export const useChitSchedules = (chitId: number) => {
  return useQuery({
    queryKey: ["chitSchedules", chitId],
    queryFn: () => chitService.getChitSchedules(chitId),
    enabled: !!chitId,
  });
};
