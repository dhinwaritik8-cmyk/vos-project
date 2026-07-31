"use client";

import { useState } from "react";
import { useUpdateSiteVisitStatus } from "../hooks/use-site-visits";

export default function SiteVisitStatus({
  id,
  status,
}: {
  id: string;
  status: string;
}) {
  const { mutate, isPending } = useUpdateSiteVisitStatus();

  const [loading, setLoading] = useState<string | null>(null);

  function update(nextStatus: string) {
    if (loading) return;

    setLoading(nextStatus);

    mutate(
      {
        id,
        status: nextStatus,
      },
      {
        onSettled: () => {
          setLoading(null);
        },
      },
    );
  }

  if (status === "COMPLETED") {
    return (
      <span className="rounded-full bg-green-100 px-3 py-2 text-sm font-bold text-green-700">
        ✅ Visit Completed
      </span>
    );
  }

  if (status === "CANCELLED") {
    return (
      <span className="rounded-full bg-red-100 px-3 py-2 text-sm font-bold text-red-700">
        ❌ Visit Cancelled
      </span>
    );
  }

  return (
    <div className="flex flex-wrap gap-3">
      <button
        disabled={isPending || loading !== null}
        onClick={() => update("COMPLETED")}
        className="rounded-xl bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
      >
        {loading === "COMPLETED" ? "Completing..." : "Complete Visit"}
      </button>

      <button
        disabled={isPending || loading !== null}
        onClick={() => update("CANCELLED")}
        className="rounded-xl bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
      >
        {loading === "CANCELLED" ? "Cancelling..." : "Cancel Visit"}
      </button>
    </div>
  );
}