"use client";

import { useState } from "react";
import {
  Loader2,
  UserPlus,
  X,
} from "lucide-react";

import { useAssignLead } from "../hooks/use-leads";

type Props = {
  leadId: string;
  agents: any[];
  onClose: () => void;
};

export default function LeadAssignmentModal({
  leadId,
  agents,
  onClose,
}: Props) {
  const [agentId, setAgentId] =
    useState("");

  const {
    mutate,
    isPending,
  } = useAssignLead();

  function submit() {
    if (!agentId) {
      alert("Select agent");
      return;
    }

    mutate(
      {
        id: leadId,
        agentId,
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
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b p-5">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <UserPlus className="h-5 w-5" />
            Assign Lead
          </h2>

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-5">
          <select
            value={agentId}
            onChange={(e) =>
              setAgentId(e.target.value)
            }
            className="min-h-[44px] w-full rounded-xl border px-4 outline-none focus:border-black"
          >
            <option value="">
              Select Agent
            </option>

            {agents.map((agent: any) => (
              <option
                key={agent.id}
                value={agent.id}
              >
                {agent.firstName}{" "}
                {agent.lastName}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t p-5 sm:flex-row sm:justify-end">
          <button
            onClick={onClose}
            className="min-h-[44px] rounded-xl border px-5 hover:bg-slate-50"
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
              ? "Assigning..."
              : "Assign Lead"}
          </button>
        </div>
      </div>
    </div>
  );
}