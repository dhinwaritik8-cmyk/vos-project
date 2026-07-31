"use client";

import {
  MapPin,
  Search,
  Building2,
  IndianRupee,
} from "lucide-react";


export default function HeroSearch() {

  return (
    <div className="w-full max-w-6xl rounded-3xl border border-white/20 bg-white/10 p-5 backdrop-blur-xl shadow-2xl">

      <div className="grid gap-4 md:grid-cols-4">


        {/* Property Type */}

        <div className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4">

          <Building2
            className="text-emerald-600"
            size={22}
          />

          <div>
            <p className="text-xs text-slate-500">
              Property Type
            </p>

            <p className="font-semibold text-slate-900">
              Residential
            </p>
          </div>

        </div>



        {/* Location */}

        <div className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4">

          <MapPin
            className="text-emerald-600"
            size={22}
          />

          <div>
            <p className="text-xs text-slate-500">
              Location
            </p>

            <p className="font-semibold text-slate-900">
              Jaipur
            </p>
          </div>

        </div>



        {/* Budget */}

        <div className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4">

          <IndianRupee
            className="text-emerald-600"
            size={22}
          />

          <div>
            <p className="text-xs text-slate-500">
              Budget
            </p>

            <p className="font-semibold text-slate-900">
              ₹50 Lakh+
            </p>
          </div>

        </div>



        {/* Button */}

        <button
          className="flex items-center justify-center gap-3 rounded-2xl bg-emerald-600 px-6 py-4 font-semibold text-white transition hover:bg-emerald-500"
        >

          <Search size={20}/>

          Search Property

        </button>


      </div>

    </div>
  );
}