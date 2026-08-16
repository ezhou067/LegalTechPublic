"use client";

import { useActionState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { uploadDocumentAction, type UploadDocumentState } from "./actions";

export function UploadForm({ transactionId }: { transactionId: string }) {
  const action = uploadDocumentAction.bind(null, transactionId);
  const [state, formAction, pending] = useActionState<UploadDocumentState, FormData>(
    action,
    null,
  );
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form
      ref={formRef}
      action={async (formData) => {
        await formAction(formData);
        formRef.current?.reset();
      }}
      className="flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-white p-4"
    >
      <input
        type="file"
        name="file"
        required
        className="flex-1 text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-100 file:px-3 file:py-1.5 file:text-sm file:font-medium hover:file:bg-slate-200"
      />
      <Button type="submit" variant="secondary" disabled={pending}>
        {pending ? "Uploading…" : "Upload document"}
      </Button>
      {state?.error && (
        <p className="w-full text-sm text-red-600" role="alert">
          {state.error}
        </p>
      )}
    </form>
  );
}
