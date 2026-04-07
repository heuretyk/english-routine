"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/", label: "Today", icon: "📋" },
  { href: "/sources", label: "素材集", icon: "📚" },
  { href: "/settings", label: "設定", icon: "⚙️" },
] as const;

export function BottomNav() {
  const pathname = usePathname();

  if (pathname === "/onboarding") return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#0f172a] border-t border-[#1e293b] z-50">
      <div className="max-w-[480px] mx-auto flex">
        {TABS.map((tab) => {
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 no-underline transition-colors ${
                active ? "text-[#4ade80]" : "text-[#475569]"
              }`}
            >
              <span className="text-base">{tab.icon}</span>
              <span className="text-[10px] font-semibold">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
