"use client";

import { useMutation } from "@tanstack/react-query";
import authService from "@/services/auth.service";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export function useRegister(){

  const router = useRouter();

  return useMutation({

    mutationFn: authService.register,

    onSuccess(){

      toast.success(
        "Account created successfully"
      );

      const redirect =
        new URLSearchParams(
          window.location.search
        ).get("redirect");

      router.push(
        redirect
        ? `/login?redirect=${encodeURIComponent(redirect)}`
        : "/login"
      );

    },

    onError(error:any){

      toast.error(
        error.response?.data?.message ||
        "Registration failed"
      );

    }

  });

}
