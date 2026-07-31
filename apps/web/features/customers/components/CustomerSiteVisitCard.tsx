"use client";

import {
  CalendarDays,
  Clock3,
  User,
} from "lucide-react";

type Props = {
  visit: any;
};

export default function CustomerSiteVisitCard({
  visit,
}: Props) {
  const scheduledDate = visit?.scheduledAt
    ? new Date(
        visit.scheduledAt
      ).toLocaleString()
    : "-";

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">
            Site Visit
          </h2>

          <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
            <CalendarDays className="h-4 w-4" />
            <span>{scheduledDate}</span>
          </div>
        </div>

        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
          {visit.status}
        </span>
      </div>

      {visit.lead?.agent && (
        <div className="mt-6 rounded-xl border bg-slate-50 p-4">
          <div className="mb-3 flex items-center gap-2">
            <User className="h-4 w-4 text-slate-500" />
            <span className="font-semibold">
              Assigned Agent
            </span>
          </div>

          <p className="font-medium">
            {visit.lead.agent.firstName}{" "}
            {visit.lead.agent.lastName}
          </p>
        </div>
      )}

      {visit.notes && (
        <div className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
          <Clock3 className="mt-0.5 h-4 w-4 flex-shrink-0" />
          <p>{visit.notes}</p>
        </div>
      )}
    </div>
  );
}