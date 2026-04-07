"use client";

import { useState } from "react";
import { TaskCard } from "./TaskCard";
import { HowTo } from "./HowTo";
import type { CuratedMaterial } from "@/app/types/curation";
import type { VocabMemo } from "@/app/types/vocab";

export function VocabTask({
  done,
  material,
  todayMemos,
  onToggle,
  onAddMemo,
  onRemoveMemo,
}: {
  done: boolean;
  material: CuratedMaterial;
  todayMemos: VocabMemo[];
  onToggle: () => void;
  onAddMemo: (word: string, context: string, source: string) => void;
  onRemoveMemo: (id: string) => void;
}) {
  const [word, setWord] = useState("");
  const [context, setContext] = useState("");

  const handleAdd = () => {
    if (!word.trim()) return;
    onAddMemo(word.trim(), context.trim(), material.title);
    setWord("");
    setContext("");
  };

  return (
    <div className="mb-6">
      <div className="text-[11px] font-semibold text-[#64748b] uppercase tracking-wider mb-2.5">
        ② 単語ピックアップ — 10 min
      </div>
      <TaskCard done={done} label="5単語メモ完了" onToggle={onToggle}>
        <div className="text-[10px] font-semibold text-[#475569] uppercase tracking-widest mb-2">
          拾い先（どれか1つでOK）
        </div>
        <div className="flex items-center gap-2 text-xs text-[#94a3b8] mb-2">
          <span>📺</span>
          <span>↑のリスニング素材から拾う（兼用で時短）</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-[#94a3b8] mb-2">
          <span>📰</span>
          <a
            href={material.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#4ade80] no-underline font-medium"
          >
            {material.title}
          </a>
          <span className="text-[11px] text-[#475569]">{material.note}</span>
        </div>

        {/* Memo section */}
        <div className="mt-3 mb-3">
          <div className="text-[10px] font-semibold text-[#475569] uppercase tracking-widest mb-2">
            単語メモ ({todayMemos.length}/5)
          </div>
          {todayMemos.map((memo) => (
            <div
              key={memo.id}
              className="bg-[#0a0f1a] rounded-lg p-2 px-3 mb-1.5 flex justify-between items-start"
            >
              <div>
                <span className="text-[#4ade80] font-semibold text-xs">
                  {memo.word}
                </span>
                {memo.context && (
                  <div className="text-[11px] text-[#64748b] mt-0.5 italic">
                    {memo.context}
                  </div>
                )}
              </div>
              <button
                onClick={() => onRemoveMemo(memo.id)}
                className="text-[#334155] text-xs hover:text-[#64748b] ml-2 shrink-0"
              >
                ✕
              </button>
            </div>
          ))}
          {todayMemos.length < 5 && (
            <div className="flex flex-col gap-1.5 mt-2">
              <input
                type="text"
                placeholder="単語"
                value={word}
                onChange={(e) => setWord(e.target.value)}
                className="bg-[#0a0f1a] border border-[#1e293b] rounded-lg px-3 py-2 text-xs text-[#e2e8f0] placeholder-[#334155] outline-none focus:border-[#4ade80]"
              />
              <input
                type="text"
                placeholder="前後の文（任意）"
                value={context}
                onChange={(e) => setContext(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAdd()}
                className="bg-[#0a0f1a] border border-[#1e293b] rounded-lg px-3 py-2 text-xs text-[#e2e8f0] placeholder-[#334155] outline-none focus:border-[#4ade80]"
              />
              <button
                onClick={handleAdd}
                disabled={!word.trim()}
                className="self-start px-3 py-1.5 bg-[#1e293b] text-[#94a3b8] rounded-lg text-xs font-medium disabled:opacity-30"
              >
                + 追加
              </button>
            </div>
          )}
        </div>

        <HowTo
          title="やり方"
          steps={[
            "1. 読む or 聴く",
            "2. 知らない単語を5個メモ",
            "3. 前後の文ごと残す ← これ大事",
          ]}
        />
      </TaskCard>
    </div>
  );
}
