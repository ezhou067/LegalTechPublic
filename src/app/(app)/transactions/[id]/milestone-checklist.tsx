"use client";

import { useTransition } from "react";
import type { Milestone } from "@/generated/prisma/client";
import { toggleMilestoneAction } from "./actions";

export function MilestoneChecklist({
  transactionId,
  milestones,
}: {
  transactionId: string;
  milestones: Milestone[];
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
      {milestones.map((milestone) => (
        <li key={milestone.id} className="flex items-start gap-3 p-4">
          <input
            type="checkbox"
            checked={milestone.status === "DONE"}
            disabled={isPending}
            onChange={() =>
              startTransition(() => toggleMilestoneAction(transactionId, milestone.id))
            }
            className="mt-1 h-4 w-4 accent-blue-600"
          />
          <div>
            <p
              className={`text-sm font-medium ${
                milestone.status === "DONE" ? "text-slate-400 line-through" : "text-slate-900"
              }`}
            >
              {milestone.title}
            </p>
            <p className="mt-0.5 text-sm text-slate-500">{milestone.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
