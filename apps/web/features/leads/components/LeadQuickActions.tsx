"use client";

import {
  CalendarPlus,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useState } from "react";

import { hasPermission } from "@/lib/permissions";

import LeadFollowUpModal from "./LeadFollowUpModal";
import SiteVisitCreate from "./SiteVisitCreate";

type Props = {
  lead: any;
};

export default function LeadQuickActions({
  lead,
}: Props) {
  const [showFollowUp, setShowFollowUp] =
    useState(false);

  const [showVisit, setShowVisit] =
    useState(false);

  const canCreateVisit =
    hasPermission("sitevisit.create");

  const canFollowUp =
    hasPermission("followups.create");

  const callCustomer = () => {
    window.location.href = `tel:${lead.mobile}`;
  };

  const whatsapp = () => {
    const mobile = String(lead.mobile).replace(
      /\D/g,
      ""
    );

    window.open(
      `https://wa.me/${mobile}`,
      "_blank"
    );
  };

  const btn =
    "inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition active:scale-95";

  return (
    <>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <button
          onClick={callCustomer}
          className={`${btn} bg-green-600 hover:bg-green-700`}
        >
          <Phone className="h-5 w-5" />
          Call
        </button>

        <button
          onClick={whatsapp}
          className={`${btn} bg-emerald-600 hover:bg-emerald-700`}
        >
          <MessageCircle className="h-5 w-5" />
          WhatsApp
        </button>

        {canFollowUp && (
          <button
            onClick={() =>
              setShowFollowUp(true)
            }
            className={`${btn} bg-black hover:bg-slate-800`}
          >
            <CalendarPlus className="h-5 w-5" />
            Follow Up
          </button>
        )}

        {canCreateVisit && (
          <button
            onClick={() =>
              setShowVisit(true)
            }
            className={`${btn} bg-blue-600 hover:bg-blue-700`}
          >
            <MapPin className="h-5 w-5" />
            Site Visit
          </button>
        )}
      </div>

      {showFollowUp && (
        <LeadFollowUpModal
          leadId={lead.id}
          onClose={() =>
            setShowFollowUp(false)
          }
        />
      )}

      {showVisit && (
        <SiteVisitCreate
          leadId={lead.id}
          agentId={lead.agentId}
          onClose={() =>
            setShowVisit(false)
          }
        />
      )}
    </>
  );
}