"use client";

import {
  CalendarClock,
  CheckCircle2,
  Clock3,
} from "lucide-react";

import {
  useLeadFollowUps,
  useUpdateFollowUpStatus,
} from "../hooks/use-lead-followups";

type Props = {
  leadId: string;
};

export default function LeadFollowUpList({
  leadId,
}: Props) {
  const {
    data: followUps,
    isLoading,
  } = useLeadFollowUps(leadId);

  const {
    mutate: updateStatus,
    isPending,
  } = useUpdateFollowUpStatus();

  if (isLoading) {
    return (
      <div className="rounded-2xl border bg-white p-5 sm:p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 w-40 rounded bg-slate-200" />
          <div className="h-28 rounded-xl bg-slate-100" />
        </div>
      </div>
    );
  }

  if (!followUps?.length) {
    return (
      <div className="rounded-2xl border border-dashed bg-white p-8 text-center">
        <CalendarClock className="mx-auto mb-3 h-10 w-10 text-slate-300" />
        <p className="font-semibold text-slate-700">
          No Follow Ups
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Follow ups will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-black sm:text-xl">
          Follow Ups
        </h2>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {followUps.length}
        </span>
      </div>

      <div className="space-y-4">
        {followUps.map((item: any) => {
          const due = new Date(item.followUpDate);
          const overdue =
            item.status === "PENDING" &&
            due.getTime() < Date.now();

          return (
            <div
              key={item.id}
              className="
                rounded-2xl
                border
                bg-white
                p-4
                shadow-sm
                transition
                hover:shadow-md
              "
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0 flex-1 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-slate-100 p-2">
                      <Clock3 className="h-5 w-5 text-slate-700" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wide text-slate-500">
                        Follow Up Date
                      </p>

                      <p className="break-words font-semibold text-slate-800">
                        {due.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">
                      Notes
                    </p>

                    <p className="mt-1 break-words text-sm text-slate-700">
                      {item.note || "No notes"}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <span
                      className={`
                        rounded-full
                        px-3
                        py-1
                        text-xs
                        font-bold
                        ${
                          item.status === "COMPLETED"
                            ? "bg-green-100 text-green-700"
                            : overdue
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }
                      `}
                    >
                      {item.status === "COMPLETED"
                        ? "Completed"
                        : overdue
                        ? "Overdue"
                        : "Pending"}
                    </span>
                  </div>
                </div>

                {item.status === "PENDING" && (
                  <div className="w-full lg:w-auto">
                    <button
                      disabled={isPending}
                      onClick={() =>
                        updateStatus({
                          id: item.id,
                          status: "COMPLETED",
                        })
                      }
                      className="
                        inline-flex
                        min-h-[44px]
                        w-full
                        items-center
                        justify-center
                        gap-2
                        rounded-xl
                        bg-emerald-600
                        px-5
                        py-3
                        text-sm
                        font-semibold
                        text-white
                        transition
                        hover:bg-emerald-700
                        disabled:opacity-50
                        lg:w-auto
                      "
                    >
                      <CheckCircle2 className="h-5 w-5" />
                      Complete
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}