import { LinkButton } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { computeProgress } from "@/lib/transactions";
import {
  TRANSACTION_STATUS_LABELS,
  TRANSACTION_TYPE_LABELS,
} from "@/lib/transaction-templates";

export default async function DashboardPage() {
  const user = await requireUser();

  const transactions = await prisma.transaction.findMany({
    where: { userId: user.id },
    include: { milestones: true, teamMember: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Your transactions</h1>
          <p className="mt-1 text-sm text-slate-600">
            Everything you have open with Closeline.
          </p>
        </div>
        <LinkButton href="/dashboard/new">New transaction</LinkButton>
      </div>

      {transactions.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <h2 className="text-lg font-semibold text-slate-900">No transactions yet</h2>
          <p className="mt-2 text-sm text-slate-600">
            Start a purchase, sale, refinance, or title transfer to get going.
          </p>
          <LinkButton href="/dashboard/new" className="mt-6">
            Start a transaction
          </LinkButton>
        </div>
      ) : (
        <div className="mt-8 grid gap-4">
          {transactions.map((tx) => {
            const progress = computeProgress(tx.milestones);
            return (
              <a
                key={tx.id}
                href={`/transactions/${tx.id}`}
                className="block rounded-xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h2 className="font-semibold text-slate-900">
                        {TRANSACTION_TYPE_LABELS[tx.type]}
                      </h2>
                      <Badge tone="blue">{TRANSACTION_STATUS_LABELS[tx.status]}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{tx.propertyAddress}</p>
                    {tx.teamMember && (
                      <p className="mt-1 text-xs text-slate-500">
                        Lawyer: {tx.teamMember.name}
                      </p>
                    )}
                  </div>
                  {tx.closingDate && (
                    <div className="text-right text-sm text-slate-600">
                      <div className="text-xs uppercase tracking-wide text-slate-400">
                        Closing date
                      </div>
                      <div className="font-medium text-slate-900">
                        {tx.closingDate.toLocaleDateString()}
                      </div>
                    </div>
                  )}
                </div>
                <div className="mt-4">
                  <div className="mb-1 flex justify-between text-xs text-slate-500">
                    <span>Progress</span>
                    <span>{progress}%</span>
                  </div>
                  <ProgressBar percent={progress} />
                </div>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
