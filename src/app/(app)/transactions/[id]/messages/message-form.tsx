"use client";

import { useActionState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { sendMessageAction, type SendMessageState } from "./actions";

export function MessageForm({ transactionId }: { transactionId: string }) {
  const action = sendMessageAction.bind(null, transactionId);
  const [state, formAction, pending] = useActionState<SendMessageState, FormData>(action, null);
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form
      ref={formRef}
      action={async (formData) => {
        await formAction(formData);
        formRef.current?.reset();
      }}
      className="flex items-end gap-3"
    >
      <textarea
        name="body"
        required
        rows={2}
        placeholder="Send a message to your lawyer…"
        className="flex-1 resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
      <Button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send"}
      </Button>
      {state?.error && (
        <p className="text-sm text-red-600" role="alert">
          {state.error}
        </p>
      )}
    </form>
  );
}
