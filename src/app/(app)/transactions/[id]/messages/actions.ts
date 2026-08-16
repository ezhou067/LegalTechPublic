"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateMockLawyerReply } from "@/lib/mock-lawyer-replies";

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

export type SendMessageState = { error: string } | null;

const schema = z.object({
  body: z.string().trim().min(1, "Type a message first."),
});

export async function sendMessageAction(
  transactionId: string,
  _prevState: SendMessageState,
  formData: FormData,
): Promise<SendMessageState> {
  const { user } = await assertOwnership(transactionId);

  const parsed = schema.safeParse({ body: formData.get("body") });
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  await prisma.message.create({
    data: {
      transactionId,
      senderType: "CLIENT",
      senderUserId: user.id,
      body: parsed.data.body,
    },
  });

  await prisma.message.create({
    data: {
      transactionId,
      senderType: "LAWYER",
      body: generateMockLawyerReply(parsed.data.body),
    },
  });

  revalidatePath(`/transactions/${transactionId}/messages`);
  return null;
}
