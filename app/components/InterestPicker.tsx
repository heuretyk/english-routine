"use client";

import { INTEREST_CATEGORIES } from "@/app/lib/constants";

export function InterestPicker({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (interests: string[]) => void;
}) {
  const toggle = (id: string) => {
    if (selected.includes(id)) {
      onChange(selected.filter((s) => s !== id));
    } else {
      onChange([...selected, id]);
    }
  };

  return (
    <div>
      <div className="text-sm text-[#94a3b8] mb-4">
        興味のあるジャンルを3つ以上選んでください
      </div>
      <div className="grid grid-cols-2 gap-2">
        {INTEREST_CATEGORIES.map((cat) => {
          const active = selected.includes(cat.id);
          return (
            <button
              key={cat.id}
              onClick={() => toggle(cat.id)}
              className={`flex items-center gap-2 px-3 py-3 rounded-xl border text-left transition-all ${
                active
                  ? "bg-[#052e16] border-[#166534] text-[#4ade80]"
                  : "bg-[#0f172a] border-[#1e293b] text-[#94a3b8]"
              }`}
            >
              <span className="text-lg">{cat.emoji}</span>
              <span className="text-xs font-medium">{cat.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
