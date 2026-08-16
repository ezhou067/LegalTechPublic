import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { MessageForm } from "./message-form";

export default async function MessagesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;

  const transaction = await prisma.transaction.findUnique({
    where: { id },
    include: {
      teamMember: true,
      messages: { orderBy: { createdAt: "asc" } },
    },
  });

  if (!transaction || transaction.userId !== user.id) {
    notFound();
  }

  return (
    <div className="flex h-[32rem] flex-col rounded-xl border border-slate-200 bg-white">
      <div className="flex-1 space-y-4 overflow-y-auto p-6">
        {transaction.messages.length === 0 ? (
          <p className="text-sm text-slate-500">No messages yet.</p>
        ) : (
          transaction.messages.map((message) => {
            const isClient = message.senderType === "CLIENT";
            return (
              <div key={message.id} className={`flex ${isClient ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-md rounded-2xl px-4 py-2.5 text-sm ${
                  isClient ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-900"
                }`}>
                  {!isClient && transaction.teamMember && (
                    <p className="mb-1 text-xs font-semibold text-slate-500">
                      {transaction.teamMember.name}
                    </p>
                  )}
                  <p className="whitespace-pre-wrap">{message.body}</p>
                  <p
                    className={`mt-1 text-[11px] ${
                      isClient ? "text-blue-100" : "text-slate-400"
                    }`}
                  >
                    {message.createdAt.toLocaleString()}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
      <div className="border-t border-slate-200 p-4">
        <MessageForm transactionId={id} />
      </div>
    </div>
  );
}
