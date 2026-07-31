"use client";

import {
  Building2,
  Phone,
  User,
} from "lucide-react";

type Props = {
  lead: any;
};

export default function CustomerLeadCard({
  lead,
}: Props) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="truncate text-xl font-bold">
            {lead.property?.title ||
              "Property Enquiry"}
          </h2>

          <div className="mt-3 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
            {lead.status}
          </div>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
          <Building2 className="h-6 w-6" />
        </div>
      </div>

      {lead.agent && (
        <div className="mt-6 rounded-xl border bg-slate-50 p-4">
          <div className="mb-3 flex items-center gap-2">
            <User className="h-4 w-4 text-slate-500" />
            <p className="font-semibold">
              Assigned Agent
            </p>
          </div>

          <p className="font-medium">
            {lead.agent.firstName}{" "}
            {lead.agent.lastName}
          </p>

          {lead.agent.mobile && (
            <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
              <Phone className="h-4 w-4" />
              <span>{lead.agent.mobile}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}