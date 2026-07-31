"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import LeadActivityAdd from "../components/LeadActivityAdd";
import LeadActivityTimeline from "../components/LeadActivityTimeline";
import LeadFollowUpList from "../components/LeadFollowUpList";
import LeadQuickActions from "../components/LeadQuickActions";
import LeadStatusBadge from "../components/LeadStatusBadge";
import SiteVisitList from "../components/SiteVisitList";

import {
  useLead,
  useUpdateLeadStatus,
  useConvertBooking,
} from "../hooks/use-leads";

import { hasPermission } from "@/lib/permissions";
import { useState } from "react";
import ConvertBookingModal from "../components/ConvertBookingModal";

export default function LeadDetailsPage() {
  const { id } = useParams<{ id: string }>();

  const {
    data: lead,
    isLoading,
  } = useLead(id);

  const {
    mutate: updateStatus,
  } = useUpdateLeadStatus();

  const [showBooking,setShowBooking] = useState(false);

  
  if (isLoading)
    return (
      <div className="p-6">
        Loading...
      </div>
    );

  if (!lead)
    return (
      <div className="p-6 text-red-600">
        Lead not found.
      </div>
    );

  return (
    <div className="space-y-6">
      <Link
        href="/leads"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-black"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Leads
      </Link>

      <div className="rounded-2xl border bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <h1 className="break-words text-2xl font-black sm:text-3xl">
              {lead.customerName}
            </h1>

            <p className="mt-1 text-slate-500">
              {lead.mobile}
            </p>
          </div>

          {hasPermission("lead.status.update") ? (
            <select
              value={lead.status}
              onChange={(e) => {
                const status = e.target.value;

                if (status === "BOOKED") {
                  setShowBooking(true);
                  return;
                }

                updateStatus({
                  id,
                  status,
                });
              }}
              className="min-h-[44px] rounded-xl border px-4"
            >
              <option value="NEW">NEW</option>
              <option value="CONTACTED">
                CONTACTED
              </option>
              <option value="SITE_VISIT">
                SITE_VISIT
              </option>
              <option value="NEGOTIATION">
                NEGOTIATION
              </option>
              <option value="BOOKED">
                BOOKED
              </option>
              <option value="LOST">LOST</option>
            </select>
          ) : (
            <LeadStatusBadge
              status={lead.status}
            />
          )}
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

          <Info
            label="Email"
            value={lead.email}
          />

          <Info
            label="Agent"
            value={
              lead.agent
                ? `${lead.agent.firstName} ${lead.agent.lastName}`
                : "Unassigned"
            }
          />

          <Info
            label="Property"
            value={lead.property?.title}
          />

          <Info
            label="Project"
            value={lead.project?.name}
          />

          <Info
            label="Plot"
            value={
              lead.plot
                ? `Plot ${lead.plot.plotNumber}`
                : "-"
            }
          />

          <Info
            label="Source"
            value={lead.source}
          />

          <Info
            label="Created"
            value={
              lead.createdAt
                ? new Date(lead.createdAt).toLocaleDateString("en-GB")
                : "-"
            }
          />

          <Info
            label="Message"
            value={lead.message}
          />

        </div>

        <div className="mt-6">
          <LeadQuickActions lead={lead} />
        </div>
      </div>

      <LeadActivityAdd leadId={id} />

      <LeadActivityTimeline
        activities={lead.activities ?? []}
      />

      <LeadFollowUpList leadId={id} />

      <SiteVisitList leadId={id} />


      {showBooking && (
        <ConvertBookingModal
          lead={lead}
          onClose={() => setShowBooking(false)}
          onSuccess={()=>{
            updateStatus({
              id,
              status:"BOOKED",
            });
          }}
        />
      )}

    </div>
  );
}
function Info({
  label,
  value,
}: {
  label: string;
  value?: string | null;
}) {
  return (
    <div className="rounded-xl border bg-slate-50 p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </p>

      <p className="mt-1 break-words font-semibold text-slate-900">
        {value || "-"}
      </p>
</div>
  );
}