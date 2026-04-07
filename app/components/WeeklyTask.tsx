"use client";

import { TaskCard } from "./TaskCard";
import { HowTo } from "./HowTo";
import { SEED_WEEKLY } from "@/app/lib/constants";
import type { CuratedMaterial } from "@/app/types/curation";

export function WeeklyTask({
  done,
  material,
  onToggle,
}: {
  done: boolean;
  material: CuratedMaterial | null;
  onToggle: () => void;
}) {
  return (
    <div className="mb-6">
      <div className="text-[11px] font-semibold text-[#64748b] uppercase tracking-wider mb-2.5">
        Weekly — 週1
      </div>
      <TaskCard done={done} label="崩れた英語に触れる" onToggle={onToggle}>
        <div className="text-[10px] font-semibold text-[#475569] uppercase tracking-widest mb-2">
          おすすめ（タップして即再生）
        </div>
        {(material ? [material, ...SEED_WEEKLY.filter((w) => w.id !== material.id).slice(0, 3)] : SEED_WEEKLY.slice(0, 4)).map(
          (w) => (
            <div key={w.id} className="mb-2.5">
              <a
                href={w.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4ade80] no-underline font-medium text-sm"
              >
                {w.title}
              </a>
              <div className="text-[11px] text-[#64748b] mt-0.5">{w.note}</div>
            </div>
          ),
        )}
        <HowTo
          steps={["字幕ONで1本通して聴く。技術系以外で。"]}
        />
      </TaskCard>
    </div>
  );
}
