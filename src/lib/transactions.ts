import { prisma } from "@/lib/prisma";
import type { TransactionType } from "@/generated/prisma/client";
import {
  getMilestoneTemplate,
  welcomeMessageFor,
  TRANSACTION_TYPE_LABELS,
} from "@/lib/transaction-templates";
import { saveUploadedFile } from "@/lib/storage";

export async function createTransaction(input: {
  userId: string;
  type: TransactionType;
  propertyAddress: string;
  closingDate: Date | null;
}) {
  const teamMembers = await prisma.teamMember.findMany();
  const assigned =
    teamMembers.length > 0
      ? teamMembers[Math.floor(Math.random() * teamMembers.length)]
      : null;

  const milestoneTemplate = getMilestoneTemplate(input.type);
  const lawyerFirstName = assigned?.name.split(" ")[0] ?? "your Closeline lawyer";

  const transaction = await prisma.transaction.create({
    data: {
      userId: input.userId,
      type: input.type,
      propertyAddress: input.propertyAddress,
      closingDate: input.closingDate,
      teamMemberId: assigned?.id,
      milestones: {
        create: milestoneTemplate.map((m, index) => ({
          title: m.title,
          description: m.description,
          order: index,
          status: index === 0 ? "IN_PROGRESS" : "PENDING",
        })),
      },
      messages: assigned
        ? {
            create: [
              {
                senderType: "LAWYER",
                body: welcomeMessageFor(input.type, lawyerFirstName),
              },
            ],
          }
        : undefined,
    },
  });

  await seedRetainerAgreement(transaction.id, input.type, input.propertyAddress);

  return transaction;
}

async function seedRetainerAgreement(
  transactionId: string,
  type: TransactionType,
  propertyAddress: string,
) {
  const content = [
    "CLOSELINE — RETAINER AGREEMENT (DEMO DOCUMENT)",
    "",
    `Matter type: ${TRANSACTION_TYPE_LABELS[type]}`,
    `Property: ${propertyAddress}`,
    "",
    "This is a placeholder document generated for demonstration purposes only.",
    "By typing your name in the signature field and submitting, you simulate",
    "e-signing this document. No real legal engagement is created.",
  ].join("\n");

  const storageKey = await saveUploadedFile(transactionId, Buffer.from(content, "utf-8"));

  await prisma.document.create({
    data: {
      transactionId,
      name: "Retainer Agreement.txt",
      storageKey,
      mimeType: "text/plain",
      sizeBytes: Buffer.byteLength(content, "utf-8"),
      status: "SIGNATURE_REQUIRED",
    },
  });
}

export function computeProgress(milestones: { status: string }[]) {
  if (milestones.length === 0) return 0;
  const done = milestones.filter((m) => m.status === "DONE").length;
  return Math.round((done / milestones.length) * 100);
}
