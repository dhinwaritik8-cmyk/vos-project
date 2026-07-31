"use client";

import Link from "next/link";
import LeadStatusBadge from "./LeadStatusBadge";

const columns = [
  { key: "NEW", title: "New" },
  { key: "CONTACTED", title: "Contacted" },
  { key: "SITE_VISIT", title: "Site Visit" },
  { key: "NEGOTIATION", title: "Negotiation" },
  { key: "BOOKED", title: "Booked" },
  { key: "LOST", title: "Lost" },
];

type Props = {
  leads: any[];
};

export default function LeadPipeline({
  leads = [],
}: Props) {
  return (
    <div className="grid gap-5 xl:grid-cols-6 lg:grid-cols-3 md:grid-cols-2">
      {columns.map((column:any)=> {
        const items = leads.filter(
          (lead) => lead.status === column.key
        );

        return (
          <div
            key={column.key}
            className="rounded-2xl border bg-slate-50 p-4"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-bold">
                {column.title}
              </h3>

              <span className="rounded-full bg-white px-3 py-1 text-xs font-bold shadow-sm">
                {items.length}
              </span>
            </div>

            <div className="space-y-3">
              {items.length === 0 && (
                <div className="rounded-xl border border-dashed bg-white p-6 text-center text-sm text-slate-400">
                  No Leads
                </div>
              )}

              {items.map((lead:any)=> (
                <Link
                  key={lead.id}
                  href={`/leads/${lead.id}`}
                  className="block rounded-2xl border bg-white p-4 transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="space-y-3">
                    <div>
                      <p className="truncate font-semibold">
                        {lead.customerName}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {lead.mobile}
                      </p>
                    </div>

                    {lead.project?.name && (
                      <p className="text-xs text-slate-500">
                        {lead.project.name}
                      </p>
                    )}

                    <LeadStatusBadge
                      status={lead.status}
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}