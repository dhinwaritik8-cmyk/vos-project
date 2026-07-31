"use client";

import { useAuthStore } from "@/store/auth.store";
import { CalendarPlus, Phone } from "lucide-react";

export default function CustomerHero() {
  const user = useAuthStore((state) => state.user);

  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good Morning"
      : hour < 17
      ? "Good Afternoon"
      : "Good Evening";

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white shadow-xl">
      <div className="relative z-10">
        <p className="text-sm opacity-90">
          👋 {greeting},
        </p>

        <h1 className="mt-2 text-4xl font-black">
          {user?.firstName}
        </h1>

        <p className="mt-3 max-w-2xl text-blue-100">
          Welcome back to Vasundhara Developers.
          Manage your bookings, payments and site visits from one place.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <button className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-blue-700 transition hover:scale-105">
            <CalendarPlus className="h-5 w-5" />
            Book Site Visit
          </button>

          <button className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 font-semibold backdrop-blur transition hover:bg-white/20">
            <Phone className="h-5 w-5" />
            Contact Advisor
          </button>
        </div>
      </div>

      <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
    </div>
  );
}