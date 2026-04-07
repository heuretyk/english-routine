"use client";

import { type ReactNode } from "react";

export function TaskCard({
  done,
  label,
  onToggle,
  children,
}: {
  done: boolean;
  label: string;
  onToggle: () => void;
  children?: ReactNode;
}) {
  return (
    <div
      className={`bg-[#0f172a] rounded-[10px] mb-2 border overflow-hidden transition-colors ${
        done ? "border-[#166534] bg-[#0a1a0f]" : "border-[#1e293b]"
      }`}
    >
      <div
        className="flex items-center p-3.5 cursor-pointer gap-3"
        onClick={onToggle}
      >
        <div
          className={`w-[22px] h-[22px] rounded-[6px] border-2 flex items-center justify-center shrink-0 transition-all ${
            done
              ? "bg-[#4ade80] border-[#4ade80]"
              : "border-[#334155]"
          }`}
        >
          {done && (
            <span className="text-[#020617] text-[13px] font-extrabold">
              ✓
            </span>
          )}
        </div>
        <span
          className={`text-sm font-medium transition-colors ${
            done
              ? "text-[#4ade80] line-through decoration-[#16653480]"
              : "text-[#e2e8f0]"
          }`}
        >
          {label}
        </span>
      </div>
      {children && (
        <div className="px-3.5 pb-3.5 border-t border-[#1e293b] pt-3">
          {children}
        </div>
      )}
    </div>
  );
}
