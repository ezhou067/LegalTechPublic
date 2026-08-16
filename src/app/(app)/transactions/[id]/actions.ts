"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function assertOwnership(transactionId: string) {
  const user = await requireUser();
  const transaction = await prisma.transaction.findUnique({
    where: { id: transactionId },
  });
  if (!transaction || transaction.userId !== user.id) {
    throw new Error("Not found");
  }
  return { user, transaction };
}

export async function toggleMilestoneAction(transactionId: string, milestoneId: string) {
  const { transaction } = await assertOwnership(transactionId);

  const milestone = await prisma.milestone.findUnique({ where: { id: milestoneId } });
  if (!milestone || milestone.transactionId !== transaction.id) {
    throw new Error("Not found");
  }

  const nextStatus = milestone.status === "DONE" ? "PENDING" : "DONE";
  await prisma.milestone.update({
    where: { id: milestoneId },
    data: { status: nextStatus },
  });

  const milestones = await prisma.milestone.findMany({
    where: { transactionId: transaction.id },
    orderBy: { order: "asc" },
  });
  const allDone = milestones.every((m) => m.status === "DONE");
  const anyDone = milestones.some((m) => m.status !== "PENDING");

  await prisma.transaction.update({
    where: { id: transaction.id },
    data: {
      status: allDone ? "CLOSED" : anyDone ? "IN_PROGRESS" : "INTAKE",
    },
  });

  revalidatePath(`/transactions/${transaction.id}`);
}
