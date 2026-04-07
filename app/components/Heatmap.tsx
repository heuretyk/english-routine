"use client";

import { getLast14Days } from "@/app/lib/date-utils";
import type { DailyLog } from "@/app/types/log";

export function Heatmap({ log }: { log: DailyLog }) {
  const days = getLast14Days();

  return (
    <div className="flex gap-1 justify-between mb-5">
      {days.map((day) => {
        const entry = log[day.key] || {};
        const done = [entry.listen, entry.vocab, entry.output].filter(
          Boolean,
        ).length;
        const bg =
          done === 3
            ? "bg-[#4ade80]"
            : done === 2
              ? "bg-[#86efac]"
              : done === 1
                ? "bg-[#bbf7d0]"
                : day.isToday
                  ? "bg-[#1e293b]"
                  : "bg-[#0f172a]";
        return (
          <div key={day.key} className="flex flex-col items-center gap-[3px]">
            <span
              className={`text-[9px] ${day.isToday ? "text-[#4ade80] font-bold" : "text-[#475569]"}`}
            >
              {day.dow}
            </span>
            <div
              className={`w-[26px] h-[26px] rounded-[6px] flex items-center justify-center font-bold text-[11px] text-[#0f172a] transition-colors ${bg} ${day.isToday ? "border-2 border-[#4ade80]" : "border-2 border-transparent"}`}
            >
              {done === 3 ? "✓" : ""}
            </div>
            <span
              className={`text-[8px] tabular-nums ${day.isToday ? "text-[#4ade80]" : "text-[#334155]"}`}
            >
              {day.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
