"use client";

import { TaskCard } from "./TaskCard";
import { HowTo } from "./HowTo";
import type { CuratedMaterial } from "@/app/types/curation";

export function ListeningTask({
  done,
  material,
  onToggle,
}: {
  done: boolean;
  material: CuratedMaterial;
  onToggle: () => void;
}) {
  return (
    <div className="mb-6">
      <div className="text-[11px] font-semibold text-[#64748b] uppercase tracking-wider mb-2.5">
        ① リスニング パターン潰し — 15 min
      </div>
      <TaskCard done={done} label="パターン潰し完了" onToggle={onToggle}>
        <div className="text-[10px] font-semibold text-[#475569] uppercase tracking-widest mb-2">
          今日の素材
        </div>
        <div className="text-sm font-semibold text-[#e2e8f0] mb-1">
          {material.title}
        </div>
        <div className="text-xs text-[#64748b] mb-2.5 leading-relaxed">
          {material.note}
        </div>
        <div className="flex gap-2 mb-3">
          <a
            href={material.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#4ade80] text-[#020617] rounded-lg text-[13px] font-bold no-underline"
          >
            ▶ 聴く
          </a>
          {material.scriptUrl && (
            <a
              href={material.scriptUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1e293b] text-[#94a3b8] rounded-lg text-[13px] font-medium no-underline"
            >
              📄 スクリプト
            </a>
          )}
        </div>
        <HowTo
          title="やり方"
          steps={[
            "1. まず音だけで聴く",
            "2. 聞き取れなかった箇所でストップ",
            "3. スクリプトで確認 →「こう繋がるのか」",
            "4. 3〜5個潰したらOK",
          ]}
        />
      </TaskCard>
    </div>
  );
}
