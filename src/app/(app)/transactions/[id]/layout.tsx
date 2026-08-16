import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  TRANSACTION_STATUS_LABELS,
  TRANSACTION_TYPE_LABELS,
} from "@/lib/transaction-templates";
import { TransactionTabs } from "./transaction-tabs";

export default async function TransactionLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ id: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;

  const transaction = await prisma.transaction.findUnique({
    where: { id },
  });

  if (!transaction || transaction.userId !== user.id) {
    notFound();
  }

  return (
    <div>
      <Link href="/dashboard" className="text-sm text-slate-500 hover:text-slate-700">
        ← All transactions
      </Link>

      <div className="mt-3 flex items-center gap-3">
        <h1 className="text-2xl font-semibold text-slate-900">
          {TRANSACTION_TYPE_LABELS[transaction.type]}
        </h1>
        <Badge tone="blue">{TRANSACTION_STATUS_LABELS[transaction.status]}</Badge>
      </div>
      <p className="mt-1 text-sm text-slate-600">{transaction.propertyAddress}</p>

      <TransactionTabs id={id} />

      <div className="mt-6">{children}</div>
    </div>
  );
}
