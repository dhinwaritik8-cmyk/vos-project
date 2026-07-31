"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ShieldCheck,
} from "lucide-react";

interface HeroButton {
  text: string;
  href: string;
}

interface HeroData {
  title: string;
  subtitle: string;

  primaryButton: HeroButton;
  secondaryButton: HeroButton;
}

interface HeroContentProps {
  hero?: HeroData;
}

export default function HeroContent({
  hero,
}: HeroContentProps) {
  return (
    <div className="max-w-5xl animate-fade-up">

      {/* Badge */}

      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-5 py-2 text-sm font-medium text-emerald-300 backdrop-blur-xl">
        <Building2 size={16} />

        Rajasthan's Trusted Real Estate Company
      </div>


      {/* Heading */}

      <h1 className="mt-8 max-w-5xl text-5xl font-black leading-[1.05] tracking-tight text-white md:text-7xl">

        {hero?.title ??
          "Find Your Dream Property With Confidence"}

      </h1>


      {/* Description */}

      <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-200 md:text-xl">

        {hero?.subtitle ??
          "Discover premium residential plots, luxury villas and commercial properties with complete transparency."}

      </p>


      {/* Buttons */}

      <div className="mt-12 flex flex-wrap gap-5">

        <Link
          href={
            hero?.primaryButton?.href ??
            "/properties"
          }
          className="group inline-flex items-center gap-3 rounded-xl bg-emerald-600 px-8 py-4 font-semibold text-white shadow-lg shadow-emerald-600/30 transition duration-300 hover:-translate-y-1 hover:bg-emerald-500"
        >

          {hero?.primaryButton?.text ??
            "Explore Properties"}

          <ArrowRight
            size={18}
            className="transition-transform group-hover:translate-x-1"
          />

        </Link>


        <Link
          href={
            hero?.secondaryButton?.href ??
            "/contact"
          }
          className="rounded-xl border border-white/30 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/20"
        >

          {hero?.secondaryButton?.text ??
            "Contact Us"}

        </Link>

      </div>


      {/* Trust Points */}

      <div className="mt-14 flex flex-wrap gap-x-10 gap-y-5">

        <div className="flex items-center gap-3 text-white">
          <ShieldCheck
            className="text-emerald-400"
            size={22}
          />

          <span>
            100% Verified Properties
          </span>
        </div>


        <div className="flex items-center gap-3 text-white">
          <ShieldCheck
            className="text-emerald-400"
            size={22}
          />

          <span>
            RERA Guidance
          </span>
        </div>


        <div className="flex items-center gap-3 text-white">
          <ShieldCheck
            className="text-emerald-400"
            size={22}
          />

          <span>
            Trusted Investment Partner
          </span>
        </div>

      </div>

    </div>
  );
}