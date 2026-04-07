"use client";

import { LEVELS } from "@/app/lib/constants";

export function LevelSelector({
  selected,
  onChange,
}: {
  selected: string;
  onChange: (level: "beginner" | "intermediate" | "advanced") => void;
}) {
  return (
    <div>
      <div className="text-sm text-[#94a3b8] mb-4">
        今の英語レベルに近いものを選んでください
      </div>
      <div className="flex flex-col gap-2">
        {LEVELS.map((level) => {
          const active = selected === level.id;
          return (
            <button
              key={level.id}
              onClick={() => onChange(level.id)}
              className={`flex items-start gap-3 px-4 py-3.5 rounded-xl border text-left transition-all ${
                active
                  ? "bg-[#052e16] border-[#166534]"
                  : "bg-[#0f172a] border-[#1e293b]"
              }`}
            >
              <span className="text-2xl mt-0.5">{level.icon}</span>
              <div>
                <div
                  className={`text-sm font-semibold mb-1 ${active ? "text-[#4ade80]" : "text-[#e2e8f0]"}`}
                >
                  {level.label}
                </div>
                <div className="text-xs text-[#64748b] leading-relaxed">
                  {level.description}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
