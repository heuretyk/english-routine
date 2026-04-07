"use client";

export function StatsRow({
  todayDone,
  streak,
  minPerDay,
}: {
  todayDone: number;
  streak: number;
  minPerDay: number;
}) {
  return (
    <div className="flex items-center bg-[#0f172a] rounded-xl py-3.5 mb-5">
      <div className="flex-1 flex flex-col items-center gap-0.5">
        <span className="text-[22px] font-bold text-[#4ade80] tabular-nums">
          {todayDone}/3
        </span>
        <span className="text-[11px] text-[#64748b] uppercase tracking-wider">
          today
        </span>
      </div>
      <div className="w-px h-7 bg-[#1e293b]" />
      <div className="flex-1 flex flex-col items-center gap-0.5">
        <span className="text-[22px] font-bold text-[#4ade80] tabular-nums">
          {streak}
        </span>
        <span className="text-[11px] text-[#64748b] uppercase tracking-wider">
          streak
        </span>
      </div>
      <div className="w-px h-7 bg-[#1e293b]" />
      <div className="flex-1 flex flex-col items-center gap-0.5">
        <span className="text-[22px] font-bold text-[#4ade80] tabular-nums">
          {minPerDay}
        </span>
        <span className="text-[11px] text-[#64748b] uppercase tracking-wider">
          min/day
        </span>
      </div>
    </div>
  );
}
