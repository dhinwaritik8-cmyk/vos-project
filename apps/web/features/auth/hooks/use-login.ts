"use client";

import { useMutation } from "@tanstack/react-query";

import authService from "@/services/auth.service";

import { useAuthStore } from "@/store/auth.store";

import { useRouter } from "next/navigation";

import toast from "react-hot-toast";


export function useLogin() {

  const router = useRouter();

  const login = useAuthStore(
    (state) => state.login
  );


  return useMutation({

    mutationFn: authService.login,


   onSuccess: (response) => {
  login(
    response.user,
    response.accessToken,
    response.refreshToken,
  );

  toast.success("Welcome back!");

  const redirect =
    new URLSearchParams(
      window.location.search
    ).get("redirect");


  const role = response.user.role;

  switch (role) {
    case "CUSTOMER":
      router.replace(
        redirect || "/customer-dashboard"
      );
      break;

    case "SUPER_ADMIN":
    case "ADMIN":
      router.replace("/dashboard/admin");
      break;

    case "MANAGER":
    case "EMPLOYEE":
      router.replace("/employee-dashboard");
      break;

    default:
      router.replace("/login");
  }
},


    onError: (error: any) => {

      toast.error(
        error.response?.data?.message ??
        "Login failed"
      );

    },

  });

}
