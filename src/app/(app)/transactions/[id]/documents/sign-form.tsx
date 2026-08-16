"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { signDocumentAction, type SignDocumentState } from "./actions";

export function SignForm({
  transactionId,
  documentId,
}: {
  transactionId: string;
  documentId: string;
}) {
  const [open, setOpen] = useState(false);
  const action = signDocumentAction.bind(null, transactionId, documentId);
  const [state, formAction, pending] = useActionState<SignDocumentState, FormData>(
    action,
    null,
  );

  if (!open) {
    return (
      <Button variant="primary" onClick={() => setOpen(true)} className="text-xs px-3 py-1.5">
        Sign document
      </Button>
    );
  }

  return (
    <form action={formAction} className="mt-2 flex flex-wrap items-center gap-2">
      <input
        type="text"
        name="typedSignature"
        required
        placeholder="Type your full legal name"
        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
      <Button type="submit" disabled={pending} className="text-xs px-3 py-1.5">
        {pending ? "Signing…" : "Apply signature"}
      </Button>
      {state?.error && <p className="w-full text-xs text-red-600">{state.error}</p>}
    </form>
  );
}
