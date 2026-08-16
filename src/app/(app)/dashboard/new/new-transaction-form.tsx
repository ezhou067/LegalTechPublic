"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { TRANSACTION_TYPE_LABELS } from "@/lib/transaction-templates";
import { createTransactionAction, type NewTransactionState } from "./actions";

const TYPES = Object.entries(TRANSACTION_TYPE_LABELS) as [
  keyof typeof TRANSACTION_TYPE_LABELS,
  string,
][];

export function NewTransactionForm() {
  const [state, formAction, pending] = useActionState<NewTransactionState, FormData>(
    createTransactionAction,
    null,
  );

  return (
    <form action={formAction} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          What are you doing?
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          {TYPES.map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-300 px-4 py-3 text-sm has-checked:border-blue-600 has-checked:bg-blue-50"
            >
              <input type="radio" name="type" value={value} required className="accent-blue-600" />
              {label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="propertyAddress" className="block text-sm font-medium text-slate-700 mb-1">
          Property address
        </label>
        <input
          id="propertyAddress"
          name="propertyAddress"
          type="text"
          required
          placeholder="123 Main St, Toronto, ON"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      <div>
        <label htmlFor="closingDate" className="block text-sm font-medium text-slate-700 mb-1">
          Expected closing date (optional)
        </label>
        <input
          id="closingDate"
          name="closingDate"
          type="date"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      {state?.error && (
        <p className="text-sm text-red-600" role="alert">
          {state.error}
        </p>
      )}

      <Button type="submit" disabled={pending}>
        {pending ? "Creating…" : "Start transaction"}
      </Button>
    </form>
  );
}
