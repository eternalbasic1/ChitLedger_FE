import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authService } from "../services/auth";
import { LoginRequest, SignupRequest, User } from "../types/api";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const useAuth = () => {
  const queryClient = useQueryClient();

  const loginMutation = useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      queryClient.setQueryData(["user"], data.user);
      queryClient.setQueryData(["authStatus"], true);
    },
  });

  const signupMutation = useMutation({
    mutationFn: authService.signup,
    onSuccess: (data) => {
      queryClient.setQueryData(["user"], data.user);
      queryClient.setQueryData(["authStatus"], true);
    },
  });

  const logoutMutation = useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      queryClient.setQueryData(["user"], null);
      queryClient.setQueryData(["authStatus"], false);
      queryClient.clear();
    },
  });

  const forgotPasswordMutation = useMutation({
    mutationFn: authService.forgotPassword,
  });

  const userQuery = useQuery({
    queryKey: ["user"],
    queryFn: authService.getCurrentUser,
    staleTime: Infinity,
  });

  const authStatusQuery = useQuery({
    queryKey: ["authStatus"],
    queryFn: authService.checkAuthStatus,
    retry: false,
  });

  return {
    user: userQuery.data,
    isLoading: userQuery.isLoading,
    isAuthenticated: Boolean(userQuery.data && authStatusQuery.data),
    login: loginMutation.mutateAsync,
    signup: signupMutation.mutateAsync,
    logout: logoutMutation.mutateAsync,
    forgotPassword: forgotPasswordMutation.mutateAsync,
    loginLoading: loginMutation.isPending,
    signupLoading: signupMutation.isPending,
    logoutLoading: logoutMutation.isPending,
    forgotPasswordLoading: forgotPasswordMutation.isPending,
  };
};
