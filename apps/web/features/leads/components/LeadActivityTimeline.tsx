"use client";

import {
  CheckCircle2,
  Clock3,
  UserCircle2,
  XCircle,
} from "lucide-react";

type Props = {
  activities: any[];
};

const styles: Record<
  string,
  {
    icon: any;
    color: string;
    badge: string;
  }
> = {
  CREATED: {
    icon: UserCircle2,
    color: "bg-blue-600",
    badge: "bg-blue-100 text-blue-700",
  },
  STATUS_CHANGE: {
    icon: CheckCircle2,
    color: "bg-emerald-600",
    badge: "bg-emerald-100 text-emerald-700",
  },
  NOTE: {
    icon: Clock3,
    color: "bg-amber-500",
    badge: "bg-amber-100 text-amber-700",
  },
  CANCELLED: {
    icon: XCircle,
    color: "bg-red-600",
    badge: "bg-red-100 text-red-700",
  },
};

export default function LeadActivityTimeline({
  activities,
}: Props) {
  if (!activities?.length) {
    return (
      <div className="rounded-2xl border border-dashed bg-white p-8 text-center">
        <Clock3 className="mx-auto mb-3 h-10 w-10 text-slate-300" />
        <p className="font-semibold text-slate-700">
          No Activities
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Timeline will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-black sm:text-xl">
          Activity Timeline
        </h2>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold">
          {activities.length}
        </span>
      </div>

      <div className="relative">
        <div className="absolute left-[18px] top-0 h-full w-px bg-slate-200" />

        <div className="space-y-6">
          {activities.map((activity: any) => {
            const config =
              styles[activity.type] ??
              {
                icon: Clock3,
                color: "bg-slate-700",
                badge: "bg-slate-100 text-slate-700",
              };

            const Icon = config.icon;

            return (
              <div
                key={activity.id}
                className="relative flex gap-4"
              >
                <div
                  className={`
                    relative
                    z-10
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-full
                    text-white
                    ${config.color}
                  `}
                >
                  <Icon className="h-4 w-4" />
                </div>

                <div className="min-w-0 flex-1 rounded-2xl border bg-slate-50 p-4">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <span
                      className={`
                        w-fit
                        rounded-full
                        px-3
                        py-1
                        text-xs
                        font-bold
                        ${config.badge}
                      `}
                    >
                      {activity.type.replaceAll("_", " ")}
                    </span>

                    <span className="text-xs text-slate-500">
                      {new Date(
                        activity.createdAt,
                      ).toLocaleString()}
                    </span>
                  </div>

                  <p className="mt-3 break-words text-sm text-slate-700">
                    {activity.message}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}