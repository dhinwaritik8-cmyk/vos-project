import {
  Building2,
  ShieldCheck,
} from "lucide-react";

import { LoginForm } from "./login-form";


export function LoginCard() {

  return (

    <div className="rounded-[32px] border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-xl md:p-10">


      {/* Logo */}

      <div className="flex justify-center">


        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-600 text-white">

          <Building2 size={32} />

        </div>


      </div>



      <div className="mt-8 text-center">


        <h1 className="text-3xl font-black text-white">
          Welcome Back
        </h1>


        <p className="mt-3 text-slate-300">
          Login to your Vasundhara account
        </p>


      </div>




      <div className="mt-10">

        <LoginForm />

      </div>





      <div className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-400">


        <ShieldCheck
          size={18}
          className="text-emerald-400"
        />


        Secure Member Login


      </div>


    </div>

  );
}