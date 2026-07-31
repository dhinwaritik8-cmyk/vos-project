"use client";

import { useState } from "react";
import {
  CalendarDays,
  FileText,
  Loader2,
  MapPin,
  X,
} from "lucide-react";

import { useCreateSiteVisit } from "../hooks/use-site-visits";

type Props = {
  leadId: string;
  agentId?: string;
  onClose?: () => void;
};

export default function SiteVisitCreate({
  leadId,
  agentId,
  onClose,
}: Props) {
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");

  const {
    mutate: createVisit,
    isPending,
  } = useCreateSiteVisit();

  function submit() {
    if (!date) {
      alert("Select visit date");
      return;
    }

    createVisit(
      {
        leadId,
        agentId,
        scheduledAt: date,
        notes,
      },
      {
        onSuccess() {
          setDate("");
          setNotes("");
          onClose?.();
        },
      }
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b p-5">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <MapPin className="h-5 w-5 text-blue-600" />
            Schedule Site Visit
          </h2>

          {onClose && (
            <button
              onClick={onClose}
              className="rounded-lg p-2 hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <div className="space-y-5 p-5">
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <CalendarDays className="h-4 w-4" />
              Visit Date & Time
            </label>

            <input
              type="datetime-local"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="min-h-[44px] w-full rounded-xl border px-4 outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <FileText className="h-4 w-4" />
              Notes
            </label>

            <textarea
              rows={5}
              value={notes}
              placeholder="Visit instructions..."
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl border px-4 py-3 outline-none focus:border-black"
            />
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t p-5 sm:flex-row sm:justify-end">
          {onClose && (
            <button
              onClick={onClose}
              className="min-h-[44px] rounded-xl border px-5 hover:bg-slate-50"
            >
              Cancel
            </button>
          )}

          <button
            disabled={isPending}
            onClick={submit}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {isPending && (
              <Loader2 className="h-4 w-4 animate-spin" />
            )}

            {isPending
              ? "Scheduling..."
              : "Schedule Visit"}
          </button>
        </div>
      </div>
    </div>
  );
}