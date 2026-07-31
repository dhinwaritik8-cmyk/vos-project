"use client";

import {
  CalendarDays,
  ClipboardList,
  User,
} from "lucide-react";

import { useSiteVisits } from "../hooks/use-site-visits";
import SiteVisitStatus from "./SiteVisitStatus";

type Props = {
  leadId: string;
};

export default function SiteVisitList({
  leadId,
}: Props) {
  const {
    data,
    isLoading,
  } = useSiteVisits(leadId);

  if (isLoading) {
    return (
      <div className="rounded-2xl border bg-white p-5 sm:p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 w-48 rounded bg-slate-200" />
          <div className="h-32 rounded-xl bg-slate-100" />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-black sm:text-xl">
          Site Visits
        </h2>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {data?.length ?? 0} Visit
          {(data?.length ?? 0) !== 1 && "s"}
        </span>
      </div>

      {!data?.length && (
        <div className="rounded-xl border border-dashed p-8 text-center">
          <CalendarDays className="mx-auto mb-3 h-10 w-10 text-slate-300" />

          <p className="font-semibold text-slate-700">
            No Site Visits
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Schedule the first visit for this lead.
          </p>
        </div>
      )}

      <div className="space-y-5">
        {data?.map((visit: any) => (
          <div
            key={visit.id}
            className="
              rounded-2xl
              border
              bg-white
              p-4
              shadow-sm
              transition
              hover:shadow-md
              sm:p-5
            "
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              {/* Left */}
              <div className="min-w-0 flex-1 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-slate-100 p-2">
                    <CalendarDays className="h-5 w-5 text-slate-700" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wide text-slate-500">
                      Scheduled Date
                    </p>

                    <p className="break-words font-semibold text-slate-800">
                      {new Date(
                        visit.scheduledAt,
                      ).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-slate-100 p-2">
                    <ClipboardList className="h-5 w-5 text-slate-700" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wide text-slate-500">
                      Notes
                    </p>

                    <p className="break-words text-sm text-slate-700">
                      {visit.notes || "No notes available."}
                    </p>
                  </div>
                </div>

                {visit.agent && (
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-slate-100 p-2">
                      <User className="h-5 w-5 text-slate-700" />
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-500">
                        Assigned Employee
                      </p>

                      <p className="font-medium text-slate-800">
                        {visit.agent.firstName}{" "}
                        {visit.agent.lastName}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Right */}
              <div className="flex w-full flex-col gap-3 lg:w-auto lg:min-w-[230px]">
                <SiteVisitStatus
                  id={visit.id}
                  status={visit.status}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}