"use client";

import {
  Building2,
  ShieldCheck,
  BriefcaseBusiness,
} from "lucide-react";

import Link from "next/link";

import { LoginForm } from "@/features/auth/components/login-form";


export default function EmployeeLoginPage() {

  return (

    <main className="relative min-h-screen overflow-hidden bg-slate-950">


      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-black" />


      <div className="absolute left-0 top-20 h-[450px] w-[450px] rounded-full bg-blue-500/20 blur-[120px]" />


      <div className="absolute right-0 bottom-0 h-[450px] w-[450px] rounded-full bg-cyan-400/10 blur-[120px]" />





      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-16">


        <div className="w-full max-w-md rounded-[36px] border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-xl md:p-10">





          {/* Logo */}


          <div className="flex justify-center">


            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white">

              <BriefcaseBusiness size={34}/>

            </div>


          </div>





          <div className="mt-8 text-center">


            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              Employee Portal
            </p>


            <h1 className="mt-4 text-4xl font-black text-white">
              Welcome Back
            </h1>


            <p className="mt-3 text-slate-400">
              Access your assigned work and business operations
            </p>


          </div>






          <div className="mt-10 rounded-3xl border border-white/10 bg-black/20 p-5">


            <LoginForm />


          </div>






          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-400">


            <ShieldCheck
              size={18}
              className="text-blue-400"
            />


            Authorized Employee Access


          </div>







          <div className="mt-8 text-center">


            <Link
              href="/admin-login"
              className="text-sm text-blue-400 hover:text-blue-300"
            >

              Super Admin Login

            </Link>


            <span className="mx-3 text-slate-600">
              |
            </span>


            <Link
              href="/login"
              className="text-sm text-blue-400 hover:text-blue-300"
            >

              Customer Login

            </Link>


          </div>



        </div>


      </div>


    </main>

  );

}