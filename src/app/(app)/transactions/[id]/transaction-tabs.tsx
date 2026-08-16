"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "", label: "Overview" },
  { href: "/documents", label: "Documents" },
  { href: "/messages", label: "Messages" },
  { href: "/team", label: "Team" },
];

export function TransactionTabs({ id }: { id: string }) {
  const pathname = usePathname();

  return (
    <nav className="mt-6 flex gap-1 border-b border-slate-200">
      {TABS.map((tab) => {
        const href = `/transactions/${id}${tab.href}`;
        const isActive = pathname === href;
        return (
          <Link
            key={tab.label}
            href={href}
            className={`rounded-t-lg px-4 py-2 text-sm font-medium ${
              isActive
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
