"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  registerSchema,
  RegisterFormValues,
} from "../schema/register.schema";

import { useRegister } from "../hooks/use-register";


export function RegisterForm(){

  const mutation = useRegister();


  const {
    register,
    handleSubmit,
    formState:{errors},
  } = useForm<RegisterFormValues>({

    resolver:zodResolver(
      registerSchema
    ),

  });


  return (

    <form
      onSubmit={
        handleSubmit(
          (data)=>{
            console.log("REGISTER SUBMIT:", data);
            mutation.mutate({
              ...data,
              lastName: data.lastName ?? "",
              mobile: data.mobile ?? "",
            });
          },
          (errors)=>{
            console.error("REGISTER VALIDATION:", errors);
          }
        )
      }
      className="space-y-4"
    >

      <input
        {...register("firstName")}
        placeholder="First Name"
        className="w-full rounded-lg border p-3"
      />

      <input
        {...register("lastName")}
        placeholder="Last Name"
        className="w-full rounded-lg border p-3"
      />

      <input
        {...register("email")}
        placeholder="Email"
        className="w-full rounded-lg border p-3"
      />

      <input
        {...register("mobile")}
        placeholder="Mobile"
        className="w-full rounded-lg border p-3"
      />

      <input
        type="password"
        {...register("password")}
        placeholder="Password"
        className="w-full rounded-lg border p-3"
      />


      <button
        disabled={mutation.isPending}
        className="w-full rounded-lg bg-black py-3 text-white"
      >

        {
          mutation.isPending
          ? "Creating..."
          : "Create Account"
        }

      </button>

    </form>

  );

}
