"use client";

import {
  Building2,
  Home,
  TrendingUp,
  UserRoundCheck,
  Users,
} from "lucide-react";

import { useAgentDashboard } from "@/features/dashboard/hooks/use-agent-dashboard";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import PageLoader from "@/components/common/PageLoader";

const stats = [
  {
    title:"My Leads",
    key:"total",
    icon:Users,
    color:"bg-blue-100 text-blue-600",
  },
  {
    title:"New Leads",
    key:"new",
    icon:TrendingUp,
    color:"bg-emerald-100 text-emerald-600",
  },
  {
    title:"Site Visits",
    key:"siteVisits",
    icon:Building2,
    color:"bg-violet-100 text-violet-600",
  },
  {
    title:"Booked",
    key:"booked",
    icon:Home,
    color:"bg-amber-100 text-amber-600",
  },
  {
    title:"Follow Ups",
    key:"followUps",
    icon:UserRoundCheck,
    color:"bg-cyan-100 text-cyan-600",
  },
  {
    title:"Conversion",
    key:"conversion",
    icon:TrendingUp,
    color:"bg-pink-100 text-pink-600",
  },
];

function StatCard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string;
  value: number;
  icon: any;
  color: string;
}) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h2 className="mt-3 text-4xl font-black">
            {value}
          </h2>
        </div>

        <div
          className={`flex h-14 w-14 items-center justify-center rounded-xl ${color}`}
        >
          <Icon className="h-7 w-7" />
        </div>
      </div>
    </div>
  );
}

export default function EmployeeDashboardPage() {
  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useAgentDashboard();


  const conversion =
    data?.stats?.total
    ? Math.round(
        (data.stats.booked / data.stats.total) * 100
      )
    : 0;

  if (isLoading) {
    return <PageLoader />;
  }

  if (isError) {
    return (
      <ErrorState
        title="Failed to load dashboard"
        description="Please try again."
        action={{
          label: "Retry",
          onClick: refetch,
        }}
      />
    );
  }

  return (
    <div className="space-y-8">
      <header>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
          Employee
        </p>

        <h1 className="mt-2 text-3xl font-black lg:text-4xl">
          Dashboard Overview
        </h1>

        <p className="mt-2 text-slate-500">
          Manage your assigned leads, followups and bookings.
        </p>
      </header>

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((item:any)=> (
          <StatCard
            key={item.key}
            title={item.title}
            value={
              item.key === "conversion"
              ? `${conversion}%`
              : data?.stats?.[item.key as keyof typeof data.stats] ?? 0
            }
            icon={item.icon}
            color={item.color}
          />
        ))}
      </section>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-bold">
            My Leads
          </h2>

          {data?.leads?.length ? (
            <div className="space-y-4">
              {data.leads.map((lead: any) => (
                <div
                  key={lead.id}
                  className="flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <h3 className="truncate font-semibold">
                      {lead.customerName}
                    </h3>

                    <p className="text-sm text-slate-500">
                      {lead.mobile}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="font-bold text-emerald-600">
                      {lead.status}
                    </p>

                    <p className="text-xs text-slate-500">
                      Assigned Lead
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              message="No assigned leads available."
            />
          )}
        </section>

        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-bold">
            My Latest Leads
          </h2>

          {data?.leads?.length ? (
            <div className="space-y-4">
              {data.leads.map((lead: any) => (
                <div
                  key={lead.id}
                  className="flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <h3 className="truncate font-semibold">
                      {lead.customerName}
                    </h3>

                    <p className="text-sm text-slate-500">
                      {lead.mobile}
                    </p>
                  </div>

                  <span className="w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                    {lead.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              message="No recent leads available."
            />
          )}
        </section>
      </div>
    </div>
  );
}