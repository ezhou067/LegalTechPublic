"use client";

import { useTransition } from "react";
import { deleteDocumentAction } from "./actions";

export function DeleteButton({
  transactionId,
  documentId,
}: {
  transactionId: string;
  documentId: string;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() => {
        if (confirm("Remove this document?")) {
          startTransition(() => deleteDocumentAction(transactionId, documentId));
        }
      }}
      className="text-xs font-medium text-slate-400 hover:text-red-600 disabled:opacity-50"
    >
      Remove
    </button>
  );
}
