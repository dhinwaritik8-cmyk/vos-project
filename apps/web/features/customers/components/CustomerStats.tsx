"use client";

import {
  Building2,
  CalendarDays,
  ClipboardList,
  WalletCards,
} from "lucide-react";

export default function CustomerStats({
  leads,
  siteVisits,
  stats,
}: any) {
  const cards = [
    {
      title: "Enquiries",
      value: leads.length,
      icon: ClipboardList,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Site Visits",
      value: siteVisits.length,
      icon: CalendarDays,
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      title: "Bookings",
      value: stats.totalBookings || 0,
      icon: Building2,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Paid Amount",
      value: `₹${(stats.totalPaid || 0).toLocaleString("en-IN")}`,
      icon: WalletCards,
      color: "bg-amber-100 text-amber-600",
    },
  ];

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card:any)=> {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">
                  {card.title}
                </p>

                <h2 className="mt-3 text-3xl font-black">
                  {card.value}
                </h2>
              </div>

              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl ${card.color}`}
              >
                <Icon className="h-7 w-7" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}