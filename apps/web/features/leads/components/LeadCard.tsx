"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Phone,
  User,
} from "lucide-react";

import LeadStatusBadge from "./LeadStatusBadge";

type Props = {
  lead: any;
};

export default function LeadCard({
  lead,
}: Props) {
  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-lg font-bold">
            {lead.customerName}
          </h3>

          <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
            <Phone className="h-4 w-4" />
            <span>{lead.mobile}</span>
          </div>
        </div>

        <LeadStatusBadge status={lead.status} />
      </div>

      <div className="mt-5 space-y-3 text-sm">
        {(lead.property || lead.project || lead.plot) && (
          <div className="flex items-start gap-2">
            <Building2 className="mt-0.5 h-4 w-4 text-slate-400" />

            <div className="min-w-0">
              {lead.property?.title ||
                lead.project?.name ||
                (lead.plot
                  ? `Plot ${lead.plot.plotNumber}`
                  : "-")}
            </div>
          </div>
        )}

        {lead.agent && (
          <div className="flex items-start gap-2">
            <User className="mt-0.5 h-4 w-4 text-slate-400" />

            <span>
              {lead.agent.firstName}{" "}
              {lead.agent.lastName}
            </span>
          </div>
        )}
      </div>

      <Link
        href={`/leads/${lead.id}`}
        className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-black px-5 font-semibold text-white transition hover:bg-slate-800"
      >
        Open Lead
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}