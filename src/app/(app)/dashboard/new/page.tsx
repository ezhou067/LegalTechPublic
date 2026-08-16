import { NewTransactionForm } from "./new-transaction-form";

export default function NewTransactionPage() {
  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-2xl font-semibold text-slate-900">Start a new transaction</h1>
      <p className="mt-1 text-sm text-slate-600">
        We&apos;ll assign a lawyer and set up your checklist right away.
      </p>
      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
        <NewTransactionForm />
      </div>
    </div>
  );
}
