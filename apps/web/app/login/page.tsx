"use client";

import Link from "next/link";

import {
  Building2,
  ShieldCheck,
  Home,
  ArrowRight,
} from "lucide-react";

import { LoginForm } from "@/features/auth/components/login-form";


export default function LoginPage() {

  return (

    <main className="relative min-h-screen overflow-hidden bg-slate-950">


      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-emerald-950 to-black" />


      <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-emerald-500/20 blur-[130px]" />


      <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-green-300/10 blur-[130px]" />





      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-16">


        <div className="grid w-full max-w-6xl overflow-hidden rounded-[40px] border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl lg:grid-cols-2">





          {/* Left Side */}


          <div className="hidden flex-col justify-between bg-black/20 p-12 lg:flex">


            <div>


              <div className="flex items-center gap-4">


                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-600 text-white">

                  <Building2 size={34}/>

                </div>


                <div>

                  <h1 className="text-3xl font-black text-white">
                    VOS
                  </h1>


                  <p className="text-sm text-slate-400">
                    Vasundhara Developers
                  </p>

                </div>


              </div>





              <h2 className="mt-16 text-5xl font-black leading-tight text-white">

                Find Your
                <br />

                Dream Property

              </h2>




              <p className="mt-8 max-w-md text-lg leading-8 text-slate-300">

                Explore premium projects, properties and investment opportunities with Vasundhara Developers.

              </p>




              <div className="mt-10 flex items-center gap-3 text-slate-300">


                <Home
                  className="text-emerald-400"
                />


                Verified Real Estate Experience


              </div>


            </div>




            <div className="flex items-center gap-2 text-sm text-slate-400">


              <ShieldCheck
                className="text-emerald-400"
                size={18}
              />


              Secure Customer Portal


            </div>



          </div>








          {/* Login Card */}


          <div className="p-8 md:p-12">


            <div className="mx-auto max-w-md">



              <div className="mb-10 text-center">


                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
                  Customer Portal
                </p>


                <h1 className="mt-4 text-4xl font-black text-white">
                  Welcome Back
                </h1>


                <p className="mt-3 text-slate-400">
                  Login to manage your property journey
                </p>


              </div>





              <div className="rounded-3xl border border-white/10 bg-white/10 p-6">


                <LoginForm />


              </div>






              <div className="mt-8 text-center text-slate-300">


                Don't have an account?


                <Link
                  href="/register"
                  className="ml-2 font-semibold text-emerald-400 hover:text-emerald-300"
                >

                  Register

                  <ArrowRight
                    className="ml-1 inline"
                    size={15}
                  />

                </Link>


              </div>






              <div className="mt-8 text-center">


                <Link
                  href="/employee-login"
                  className="text-sm text-emerald-400"
                >
                  Employee Login
                </Link>


                <span className="mx-3 text-slate-600">
                  |
                </span>


                <Link
                  href="/admin-login"
                  className="text-sm text-emerald-400"
                >
                  Super Admin Login
                </Link>


              </div>




            </div>


          </div>


        </div>


      </div>


    </main>

  );

}