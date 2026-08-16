import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { readStoredFile } from "@/lib/storage";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string; documentId: string }> },
) {
  const user = await getCurrentUser();
  if (!user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const { id, documentId } = await params;

  const document = await prisma.document.findUnique({
    where: { id: documentId },
    include: { transaction: true },
  });

  if (!document || document.transactionId !== id || document.transaction.userId !== user.id) {
    return new NextResponse("Not found", { status: 404 });
  }

  const buffer = await readStoredFile(document.storageKey);

  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type": document.mimeType,
      "Content-Disposition": `inline; filename="${encodeURIComponent(document.name)}"`,
      "Content-Length": String(document.sizeBytes),
    },
  });
}
