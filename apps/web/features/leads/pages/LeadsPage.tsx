"use client";

import { useMemo, useState } from "react";
import {
  LayoutGrid,
  Table,
} from "lucide-react";

import { useAuthStore } from "@/store/auth.store";

import {
  useLeadDashboard,
} from "../hooks/use-lead-dashboard";

import {
  useLeads,
  useMyLeads,
} from "../hooks/use-leads";

import LeadFilters from "../components/LeadFilters";
import LeadPipeline from "../components/LeadPipeline";
import LeadStats from "../components/LeadStats";
import LeadTable from "../components/LeadTable";

export default function LeadsPage() {
  const [view, setView] = useState<
    "table" | "pipeline"
  >("table");

  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState("");

  const user = useAuthStore(
    (s) => s.user
  );

  const isEmployee =
    user?.role === "EMPLOYEE";

  const query = isEmployee
    ? useMyLeads()
    : useLeads();

  const {
    data: leads = [],
    isLoading,
  } = query;

  const {
    data: stats,
  } = useLeadDashboard();

  const filteredLeads = useMemo(() => {
    return leads.filter((lead: any) => {
      const searchMatch =
        !search ||
        lead.customerName
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        lead.mobile?.includes(search);

      const statusMatch =
        !status ||
        lead.status === status;

      return (
        searchMatch &&
        statusMatch
      );
    });
  }, [leads, search, status]);

  if (isLoading) {
    return (
      <div className="p-6">
        Loading Leads...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-black">
            {isEmployee
              ? "My Leads"
              : "Lead Management"}
          </h1>

          <p className="mt-2 text-slate-500">
            {isEmployee
              ? "Manage assigned enquiries."
              : "Manage leads, follow-ups & conversions."}
          </p>
        </div>

        <div className="flex rounded-xl border bg-white p-1">
          <button
            onClick={() =>
              setView("table")
            }
            className={`flex min-h-[44px] items-center gap-2 rounded-lg px-4 font-medium transition ${
              view === "table"
                ? "bg-black text-white"
                : "hover:bg-slate-100"
            }`}
          >
            <Table className="h-4 w-4" />
            Table
          </button>

          <button
            onClick={() =>
              setView("pipeline")
            }
            className={`flex min-h-[44px] items-center gap-2 rounded-lg px-4 font-medium transition ${
              view === "pipeline"
                ? "bg-black text-white"
                : "hover:bg-slate-100"
            }`}
          >
            <LayoutGrid className="h-4 w-4" />
            Pipeline
          </button>
        </div>
      </div>

      <LeadStats data={stats} />

      <LeadFilters
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
      />

      {view === "table" ? (
        <LeadTable
          leads={filteredLeads}
        />
      ) : (
        <LeadPipeline
          leads={filteredLeads}
        />
      )}
    </div>
  );
}