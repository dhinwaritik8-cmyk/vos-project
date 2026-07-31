"use client";

import {
  Building2,
  Home,
  Users,
  MapPinned,
} from "lucide-react";

interface HeroStat {
  label: string;
  value: string;
}

interface HeroStatsProps {
  stats?: HeroStat[];
}

const icons = [
  Building2,
  Home,
  Users,
  MapPinned,
];


export default function HeroStats({
  stats = [],
}: HeroStatsProps) {

  if (!stats.length) return null;


  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

      {stats.map((stat, index) => {

        const Icon =
          icons[index] ?? Building2;


        return (
          <div
            key={stat.label}
            className="group rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:bg-white/15"
          >

            <div className="flex items-center gap-4">


              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20">

                <Icon
                  size={24}
                  className="text-emerald-400"
                />

              </div>


              <div>

                <p className="text-3xl font-black text-white">
                  {stat.value}
                </p>


                <p className="mt-1 text-sm text-slate-300">
                  {stat.label}
                </p>

              </div>


            </div>

          </div>
        );

      })}

    </div>
  );
}