"use client";

import { useState } from "react";
import {
  Loader2,
  MessageSquarePlus,
} from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

import api from "@/lib/axios";

type Props = {
  leadId: string;
};

const activityTypes = [
  "NOTE",
  "CALL",
  "MESSAGE",
  "SITE_VISIT",
  "NEGOTIATION",
];

export default function LeadActivityAdd({
  leadId,
}: Props) {
  const [type, setType] = useState("NOTE");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const queryClient = useQueryClient();

  async function submit() {
    if (!message.trim()) {
      alert("Enter activity");
      return;
    }

    try {
      setLoading(true);

      await api.post(`/lead-activities/${leadId}`, {
        type,
        message: message.trim(),
      });

      setMessage("");

      queryClient.invalidateQueries({
        queryKey: ["lead", leadId],
      });
    } catch {
      alert("Failed to add activity");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm sm:p-6">
      <h2 className="mb-5 flex items-center gap-2 text-lg font-bold">
        <MessageSquarePlus className="h-5 w-5" />
        Add Activity
      </h2>

      <div className="space-y-4">
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="min-h-[44px] w-full rounded-xl border px-4 outline-none focus:border-black"
        >
          {activityTypes.map((item:any)=> (
            <option
              key={item}
              value={item}
            >
              {item.replace("_", " ")}
            </option>
          ))}
        </select>

        <textarea
          rows={4}
          value={message}
          placeholder="Write activity..."
          onChange={(e) =>
            setMessage(e.target.value)
          }
          className="w-full rounded-xl border px-4 py-3 outline-none focus:border-black"
        />

        <button
          disabled={loading}
          onClick={submit}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-black px-5 font-semibold text-white hover:bg-slate-800 disabled:opacity-60 sm:w-auto"
        >
          {loading && (
            <Loader2 className="h-4 w-4 animate-spin" />
          )}

          {loading
            ? "Saving..."
            : "Add Activity"}
        </button>
      </div>
    </div>
  );
}