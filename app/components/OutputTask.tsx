"use client";

import { TaskCard } from "./TaskCard";
import { HowTo } from "./HowTo";

export function OutputTask({
  done,
  prompt,
  onToggle,
}: {
  done: boolean;
  prompt: string;
  onToggle: () => void;
}) {
  return (
    <div className="mb-6">
      <div className="text-[11px] font-semibold text-[#64748b] uppercase tracking-wider mb-2.5">
        ③ 独り言アウトプット — 5 min
      </div>
      <TaskCard done={done} label="独り言完了" onToggle={onToggle}>
        <div className="text-[10px] font-semibold text-[#475569] uppercase tracking-widest mb-2">
          今日のお題
        </div>
        <div className="text-[15px] text-[#e2e8f0] font-medium py-3 leading-relaxed italic">
          &ldquo;{prompt}&rdquo;
        </div>
        <HowTo
          steps={[
            "文法気にしない。口から出せばOK。",
            "通勤中・シャワー中・寝る前いつでも。",
          ]}
        />
      </TaskCard>
    </div>
  );
}
