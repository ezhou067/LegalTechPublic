import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function TeamPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;

  const transaction = await prisma.transaction.findUnique({
    where: { id },
    include: { teamMember: true },
  });

  if (!transaction || transaction.userId !== user.id) {
    notFound();
  }

  if (!transaction.teamMember) {
    return <p className="text-sm text-slate-600">No one has been assigned to this file yet.</p>;
  }

  const member = transaction.teamMember;
  const initials = member.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <div className="max-w-lg rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-lg font-semibold text-blue-700">
          {initials}
        </div>
        <div>
          <h2 className="font-semibold text-slate-900">{member.name}</h2>
          <p className="text-sm text-slate-600">{member.title}</p>
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-600">{member.bio}</p>
      <a
        href={`mailto:${member.email}`}
        className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline"
      >
        {member.email}
      </a>
    </div>
  );
}
