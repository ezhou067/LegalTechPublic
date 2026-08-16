import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { UploadForm } from "./upload-form";
import { SignForm } from "./sign-form";
import { DeleteButton } from "./delete-button";

const STATUS_BADGE: Record<string, { label: string; tone: "neutral" | "blue" | "amber" | "green" }> = {
  NEEDS_REVIEW: { label: "Needs review", tone: "neutral" },
  APPROVED: { label: "Approved", tone: "blue" },
  SIGNATURE_REQUIRED: { label: "Signature required", tone: "amber" },
  SIGNED: { label: "Signed", tone: "green" },
};

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default async function DocumentsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;

  const transaction = await prisma.transaction.findUnique({
    where: { id },
    include: {
      documents: { orderBy: { createdAt: "desc" }, include: { signature: true } },
    },
  });

  if (!transaction || transaction.userId !== user.id) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <UploadForm transactionId={id} />

      {transaction.documents.length === 0 ? (
        <p className="text-sm text-slate-600">No documents yet.</p>
      ) : (
        <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {transaction.documents.map((doc) => {
            const badge = STATUS_BADGE[doc.status];
            return (
              <li key={doc.id} className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <a
                      href={`/transactions/${id}/documents/${doc.id}/file`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-medium text-blue-600 hover:underline"
                    >
                      {doc.name}
                    </a>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {formatBytes(doc.sizeBytes)} · uploaded{" "}
                      {doc.createdAt.toLocaleDateString()}
                    </p>
                    {doc.signature && (
                      <p className="mt-1 text-xs text-emerald-700">
                        Signed by {doc.signature.typedSignature} on{" "}
                        {doc.signature.signedAt.toLocaleDateString()}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge tone={badge.tone}>{badge.label}</Badge>
                    <DeleteButton transactionId={id} documentId={doc.id} />
                  </div>
                </div>
                {doc.status === "SIGNATURE_REQUIRED" && (
                  <SignForm transactionId={id} documentId={doc.id} />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
