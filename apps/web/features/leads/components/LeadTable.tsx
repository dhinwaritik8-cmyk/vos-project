"use client";

import Link from "next/link";

import { hasPermission } from "@/lib/permissions";

import LeadAssignmentButton from "./LeadAssignmentButton";
import LeadStatusBadge from "./LeadStatusBadge";

type Props = {
  leads: any[];
};

export default function LeadTable({
  leads = [],
}: Props) {
  if (!leads.length) {
    return (
      <div className="rounded-2xl border border-dashed bg-white p-10 text-center text-slate-500">
        No leads found
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-[1100px] w-full text-sm">
          <thead className="border-b bg-slate-50">
            <tr>
              {[
                "Customer",
                "Contact",
                "Property / Project",
                "Status",
                "Agent",
                "Action",
              ].map((item:any)=> (
                <th
                  key={item}
                  className="p-4 text-left font-semibold text-slate-600"
                >
                  {item}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {leads.map((lead: any) => (
              <tr
                key={lead.id}
                className="border-b transition hover:bg-slate-50"
              >
                <td className="p-4">
                  <p className="font-semibold">
                    {lead.customerName}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {lead.email || "-"}
                  </p>
                </td>

                <td className="p-4 whitespace-nowrap">
                  {lead.mobile}
                </td>

                <td className="p-4">
                  {lead.property ? (
                    <>
                      <p className="font-medium">
                        {lead.property.title}
                      </p>

                      <p className="text-xs text-slate-500">
                        Property
                      </p>
                    </>
                  ) : lead.project ? (
                    <>
                      <p className="font-medium">
                        {lead.project.name}
                      </p>

                      <p className="text-xs text-slate-500">
                        Project
                      </p>
                    </>
                  ) : lead.plot ? (
                    <>
                      <p className="font-medium">
                        Plot {lead.plot.plotNumber}
                      </p>

                      <p className="text-xs text-slate-500">
                        Plot
                      </p>
                    </>
                  ) : (
                    "-"
                  )}
                </td>

                <td className="p-4">
                  <LeadStatusBadge
                    status={lead.status}
                  />
                </td>

                <td className="p-4">
                  {lead.agent ? (
                    <span className="font-medium">
                      {lead.agent.firstName}{" "}
                      {lead.agent.lastName}
                    </span>
                  ) : hasPermission(
                      "leads.assign"
                    ) ? (
                    <LeadAssignmentButton
                      leadId={lead.id}
                    />
                  ) : (
                    <span className="text-xs text-slate-400">
                      Not Assigned
                    </span>
                  )}
                </td>

                <td className="p-4">
                  <Link
                    href={`/leads/${lead.id}`}
                    className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-black px-4 text-xs font-semibold text-white transition hover:bg-slate-800"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}