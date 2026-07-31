"use client";

import {
  BarChart3,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

import LeadStats from "../components/LeadStats";
import { useLeadDashboard } from "../hooks/use-lead-dashboard";

export default function LeadDashboardPage() {
  const {
    data,
    isLoading,
  } = useLeadDashboard();

  if (isLoading) {
    return (
      <div className="p-6">
        Loading Dashboard...
      </div>
    );
  }

  const pipeline = [
    ["New", data?.newLeads],
    ["Contacted", data?.contacted],
    ["Site Visit", data?.siteVisits],
    ["Negotiation", data?.negotiation],
    ["Booked", data?.booked],
    ["Lost", data?.lost],
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black">
          Lead Dashboard
        </h1>

        <p className="mt-2 text-slate-500">
          Track enquiries, pipeline & conversions.
        </p>
      </div>

      <LeadStats data={data} />

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-blue-600" />
            <h2 className="text-lg font-bold">
              Pipeline
            </h2>
          </div>

          <div className="space-y-3">
            {pipeline.map(([label, value]) => (
              <div
                key={String(label)}
                className="flex items-center justify-between rounded-xl bg-slate-50 p-3"
              >
                <span className="font-medium">
                  {label}
                </span>

                <span className="rounded-full bg-white px-3 py-1 text-sm font-bold shadow">
                  {value || 0}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-emerald-600" />
            <h2 className="text-lg font-bold">
              Conversion Rate
            </h2>
          </div>

          <div className="flex flex-col items-center justify-center py-10 text-center">
            <CheckCircle2 className="mb-4 h-12 w-12 text-emerald-600" />

            <div className="text-5xl font-black text-emerald-600">
              {data?.conversionRate || 0}%
            </div>

            <p className="mt-4 text-sm text-slate-500">
              Lead to Booking Conversion
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}