import { notFound } from "next/navigation";
import { ProgressBar } from "@/components/ui/progress-bar";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { computeProgress } from "@/lib/transactions";
import { MilestoneChecklist } from "./milestone-checklist";

export default async function TransactionOverviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;

  const transaction = await prisma.transaction.findUnique({
    where: { id },
    include: { milestones: { orderBy: { order: "asc" } } },
  });

  if (!transaction || transaction.userId !== user.id) {
    notFound();
  }

  const progress = computeProgress(transaction.milestones);

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <h2 className="text-lg font-semibold text-slate-900">Checklist</h2>
        <p className="mt-1 text-sm text-slate-600">
          Check off each step as it&apos;s completed. Your lawyer will keep this
          updated too.
        </p>
        <div className="mt-4">
          <MilestoneChecklist transactionId={transaction.id} milestones={transaction.milestones} />
        </div>
      </div>

      <aside className="space-y-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="text-sm font-semibold text-slate-900">Progress</h3>
          <div className="mt-3">
            <ProgressBar percent={progress} />
            <p className="mt-2 text-sm text-slate-600">{progress}% complete</p>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="text-sm font-semibold text-slate-900">Details</h3>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">Property</dt>
              <dd className="text-right text-slate-900">{transaction.propertyAddress}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Closing date</dt>
              <dd className="text-slate-900">
                {transaction.closingDate
                  ? transaction.closingDate.toLocaleDateString()
                  : "Not set"}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Opened</dt>
              <dd className="text-slate-900">{transaction.createdAt.toLocaleDateString()}</dd>
            </div>
          </dl>
        </div>
      </aside>
    </div>
  );
}
