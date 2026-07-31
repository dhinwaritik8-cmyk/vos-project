"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  loginSchema,
  LoginFormValues,
} from "../schema/login.schema";

import { useLogin } from "../hooks/use-login";

export function LoginForm() {
  const mutation = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  return (
    <form
      onSubmit={handleSubmit((data) =>
        mutation.mutate(data)
      )}
      className="space-y-5"
    >
      <div>
        <input
          {...register("email")}
          placeholder="Email"
          className="w-full rounded-lg border p-3"
        />

        <p className="text-sm text-red-500">
          {errors.email?.message}
        </p>
      </div>

      <div>
        <input
          type="password"
          {...register("password")}
          placeholder="Password"
          className="w-full rounded-lg border p-3"
        />

        <p className="text-sm text-red-500">
          {errors.password?.message}
        </p>
      </div>

      <button
        disabled={mutation.isPending}
        className="w-full rounded-lg bg-black py-3 text-white"
      >
        {mutation.isPending
          ? "Signing in..."
          : "Sign In"}
      </button>
    </form>
  );
}