"use client";

import {
  Building2,
  CheckCircle2,
  CircleDot,
  Percent,
  Users,
  Wallet,
} from "lucide-react";

type Props = {
  data: any;
};

export default function LeadStats({
  data,
}: Props) {
  const stats = [
    {
      title: "Total Leads",
      value: data?.total ?? 0,
      icon: Users,
      color: "text-blue-600 bg-blue-100",
    },
    {
      title: "New Leads",
      value: data?.newLeads ?? 0,
      icon: CircleDot,
      color: "text-cyan-600 bg-cyan-100",
    },
    {
      title: "Site Visits",
      value: data?.siteVisits ?? 0,
      icon: Building2,
      color: "text-amber-600 bg-amber-100",
    },
    {
      title: "Negotiation",
      value: data?.negotiation ?? 0,
      icon: Wallet,
      color: "text-purple-600 bg-purple-100",
    },
    {
      title: "Booked",
      value: data?.booked ?? 0,
      icon: CheckCircle2,
      color: "text-emerald-600 bg-emerald-100",
    },
    {
      title: "Conversion",
      value: `${data?.conversionRate ?? 0}%`,
      icon: Percent,
      color: "text-rose-600 bg-rose-100",
    },
  ];

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map((item:any)=> {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {item.title}
                </p>

                <h3 className="mt-3 text-3xl font-black">
                  {item.value}
                </h3>
              </div>

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}
              >
                <Icon className="h-6 w-6" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}