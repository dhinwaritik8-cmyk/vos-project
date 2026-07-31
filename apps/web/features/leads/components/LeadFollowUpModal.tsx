"use client";

import { useState } from "react";
import {
  CalendarDays,
  FileText,
  Loader2,
  X,
} from "lucide-react";

import { useCreateFollowUp } from "../hooks/use-lead-followups";

type Props = {
  leadId: string;
  onClose: () => void;
};

export default function LeadFollowUpModal({
  leadId,
  onClose,
}: Props) {
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

  const {
    mutate,
    isPending,
  } = useCreateFollowUp();

  function submit() {
    if (!date) {
      alert("Select follow up date");
      return;
    }

    mutate(
      {
        leadId,
        followUpDate: date,
        note,
      },
      {
        onSuccess() {
          onClose();
        },
      }
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b p-5">
          <h2 className="text-xl font-bold">
            Schedule Follow Up
          </h2>

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-5">
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <CalendarDays className="h-4 w-4" />
              Follow Up Date
            </label>

            <input
              type="datetime-local"
              value={date}
              onChange={(e) =>
                setDate(e.target.value)
              }
              className="min-h-[44px] w-full rounded-xl border px-4 outline-none transition focus:border-black"
            />
          </div>

          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <FileText className="h-4 w-4" />
              Notes
            </label>

            <textarea
              rows={5}
              value={note}
              onChange={(e) =>
                setNote(e.target.value)
              }
              placeholder="Write follow up notes..."
              className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-black"
            />
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t p-5 sm:flex-row sm:justify-end">
          <button
            onClick={onClose}
            className="min-h-[44px] rounded-xl border px-5 font-medium hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            disabled={isPending}
            onClick={submit}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-black px-5 font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
          >
            {isPending && (
              <Loader2 className="h-4 w-4 animate-spin" />
            )}

            {isPending
              ? "Saving..."
              : "Save Follow Up"}
          </button>
        </div>
      </div>
    </div>
  );
}