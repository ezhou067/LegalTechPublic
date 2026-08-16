"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { createTransaction } from "@/lib/transactions";

export type NewTransactionState = { error: string } | null;

const schema = z.object({
  type: z.enum(["PURCHASE", "SALE", "REFINANCE", "TITLE_TRANSFER"]),
  propertyAddress: z.string().trim().min(3, "Please enter the property address."),
  closingDate: z
    .string()
    .optional()
    .transform((v) => (v ? v : undefined)),
});

export async function createTransactionAction(
  _prevState: NewTransactionState,
  formData: FormData,
): Promise<NewTransactionState> {
  const user = await requireUser();

  const parsed = schema.safeParse({
    type: formData.get("type"),
    propertyAddress: formData.get("propertyAddress"),
    closingDate: formData.get("closingDate") || undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const { type, propertyAddress, closingDate } = parsed.data;

  const transaction = await createTransaction({
    userId: user.id,
    type,
    propertyAddress,
    closingDate: closingDate ? new Date(closingDate) : null,
  });

  redirect(`/transactions/${transaction.id}`);
}
