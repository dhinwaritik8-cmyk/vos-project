"use client";

import Link from "next/link";

import {
  ArrowRight,
  Phone,
} from "lucide-react";


export default function Cta() {

  return (

    <section className="relative overflow-hidden bg-emerald-950 py-24">


      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-900 to-black" />



      <div className="container-main relative z-10">


        <div className="rounded-[40px] border border-white/10 bg-white/10 px-8 py-14 text-center backdrop-blur-xl md:px-16">


          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
            Find Your Dream Property
          </span>



          <h2 className="mx-auto mt-6 max-w-4xl text-4xl font-black leading-tight text-white md:text-6xl">

            Ready To Take The Next Step In Real Estate?

          </h2>



          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-emerald-100/80">

            Connect with our property experts and discover the perfect investment opportunity for your future.

          </p>



          <div className="mt-10 flex flex-wrap justify-center gap-5">


            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-xl bg-emerald-600 px-8 py-4 font-semibold text-white transition hover:bg-emerald-500"
            >

              Get Started

              <ArrowRight size={18}/>

            </Link>



            <a
              href="tel:+919999999999"
              className="inline-flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
            >

              <Phone size={18}/>

              Call Now

            </a>


          </div>


        </div>


      </div>


    </section>

  );
}