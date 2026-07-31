"use client";

import Link from "next/link";
import { RegisterForm } from "@/features/auth/components/register-form";


export default function RegisterPage(){

  return (

    <main className="min-h-screen bg-slate-950 flex items-center justify-center p-6">

      <div className="w-full max-w-md rounded-3xl bg-white p-8">

        <h1 className="text-3xl font-black mb-6">
          Create Account
        </h1>

        <RegisterForm />


        <p className="mt-6 text-center">

          Already have account?

          <Link
            href="/login"
            className="ml-2 text-emerald-600"
          >
            Login
          </Link>

        </p>

      </div>

    </main>

  );

}
