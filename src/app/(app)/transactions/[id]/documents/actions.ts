"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { saveUploadedFile, deleteStoredFile } from "@/lib/storage";

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10MB

async function assertOwnership(transactionId: string) {
  const user = await requireUser();
  const transaction = await prisma.transaction.findUnique({
    where: { id: transactionId },
  });
  if (!transaction || transaction.userId !== user.id) {
    throw new Error("Not found");
  }
  return transaction;
}

export type UploadDocumentState = { error: string } | null;

export async function uploadDocumentAction(
  transactionId: string,
  _prevState: UploadDocumentState,
  formData: FormData,
): Promise<UploadDocumentState> {
  await assertOwnership(transactionId);

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { error: "Please choose a file to upload." };
  }
  if (file.size > MAX_FILE_BYTES) {
    return { error: "File is too large (10MB max)." };
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const storageKey = await saveUploadedFile(transactionId, buffer);

  await prisma.document.create({
    data: {
      transactionId,
      name: file.name || "Untitled document",
      storageKey,
      mimeType: file.type || "application/octet-stream",
      sizeBytes: file.size,
      status: "NEEDS_REVIEW",
    },
  });

  revalidatePath(`/transactions/${transactionId}/documents`);
  return null;
}

const signSchema = z.object({
  typedSignature: z.string().trim().min(2, "Please type your full name to sign."),
});

export type SignDocumentState = { error: string } | null;

export async function signDocumentAction(
  transactionId: string,
  documentId: string,
  _prevState: SignDocumentState,
  formData: FormData,
): Promise<SignDocumentState> {
  await assertOwnership(transactionId);

  const parsed = signSchema.safeParse({ typedSignature: formData.get("typedSignature") });
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const document = await prisma.document.findUnique({ where: { id: documentId } });
  if (!document || document.transactionId !== transactionId) {
    return { error: "Document not found." };
  }

  const headerList = await headers();
  const ipAddress =
    headerList.get("x-forwarded-for")?.split(",")[0].trim() ||
    headerList.get("x-real-ip") ||
    "unknown";

  await prisma.signature.upsert({
    where: { documentId },
    create: {
      documentId,
      typedSignature: parsed.data.typedSignature,
      ipAddress,
    },
    update: {
      typedSignature: parsed.data.typedSignature,
      ipAddress,
      signedAt: new Date(),
    },
  });

  await prisma.document.update({
    where: { id: documentId },
    data: { status: "SIGNED" },
  });

  revalidatePath(`/transactions/${transactionId}/documents`);
  return null;
}

export async function deleteDocumentAction(transactionId: string, documentId: string) {
  await assertOwnership(transactionId);

  const document = await prisma.document.findUnique({ where: { id: documentId } });
  if (!document || document.transactionId !== transactionId) {
    throw new Error("Not found");
  }

  await prisma.document.delete({ where: { id: documentId } });
  await deleteStoredFile(document.storageKey);

  revalidatePath(`/transactions/${transactionId}/documents`);
}
