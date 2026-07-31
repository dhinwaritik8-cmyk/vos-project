"use client";

import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";

import authService from "@/services/auth.service";
import { useAuthStore } from "@/store/auth.store";

export function useAuth() {
  const router = useRouter();

  const {
    login,
    logout,
    user,
    isAuthenticated,
    isLoading,
  } = useAuthStore();

  const loginMutation = useMutation({
    mutationFn: authService.login,

    onSuccess: (data) => {
  console.log("LOGIN RESPONSE:", data);

  login(
    data.user,
    data.accessToken,
    data.refreshToken,
  );

  console.log(
    "REFRESH TOKEN IN LOCALSTORAGE:",
    localStorage.getItem("refreshToken"),
  );

  router.replace("/dashboard");
},
  });

  const logoutUser = async () => {
    try {
      const refreshToken =
        useAuthStore.getState().refreshToken;

      if (refreshToken) {
        await authService.logout(refreshToken);
      }
    } catch (e) {
      console.error(e);
    } finally {
      logout();
      router.replace("/login");
    }
  };

  return {
    user,
    isAuthenticated,
    isLoading,

    login: loginMutation.mutate,
    loginAsync: loginMutation.mutateAsync,

    logout: logoutUser,

    loginLoading:
      loginMutation.isPending,

    loginError:
      loginMutation.error,
  };
}