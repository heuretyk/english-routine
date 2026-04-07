"use client";

import { useState, useEffect } from "react";
import * as storage from "@/app/lib/storage";
import { SEED_LISTENING, SEED_WEEKLY, SEED_ARTICLES } from "@/app/lib/constants";
import { getDayIndex } from "@/app/lib/date-utils";
import { SourceCard } from "@/app/components/SourceCard";
import type { DailyCuration } from "@/app/types/curation";

type Tab = "listening" | "weekly" | "vocab" | "history";

export default function SourcesPage() {
  const [tab, setTab] = useState<Tab>("listening");
  const [history, setHistory] = useState<DailyCuration[]>([]);
  const todayIdx = getDayIndex(SEED_LISTENING.length);

  useEffect(() => {
    const h =
      storage.get<DailyCuration[]>(storage.KEYS.CURATION_HISTORY) || [];
    setHistory(h);
  }, []);

  const tabs: { id: Tab; label: string }[] = [
    { id: "listening", label: "リスニング" },
    { id: "weekly", label: "Weekly" },
    { id: "vocab", label: "記事" },
    { id: "history", label: "履歴" },
  ];

  return (
    <div>
      <h1 className="text-[28px] font-bold tracking-tight text-[#f8fafc] mb-5">
        素材集
      </h1>

      {/* Tabs */}
      <div className="flex gap-1 mb-5 bg-[#0f172a] rounded-[10px] p-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 py-2.5 rounded-lg text-xs font-semibold transition-all ${
              tab === t.id
                ? "bg-[#1e293b] text-[#f8fafc]"
                : "text-[#64748b]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "listening" && (
        <div>
          <div className="text-[11px] font-semibold text-[#64748b] uppercase tracking-wider mb-2.5">
            リスニング素材
          </div>
          {SEED_LISTENING.map((m, i) => (
            <SourceCard key={m.id} material={m} isToday={i === todayIdx} />
          ))}
        </div>
      )}

      {tab === "weekly" && (
        <div>
          <div className="text-[11px] font-semibold text-[#64748b] uppercase tracking-wider mb-2.5">
            Weekly用チャンネル
          </div>
          {SEED_WEEKLY.map((m) => (
            <SourceCard key={m.id} material={m} />
          ))}
        </div>
      )}

      {tab === "vocab" && (
        <div>
          <div className="text-[11px] font-semibold text-[#64748b] uppercase tracking-wider mb-2.5">
            単語ピックアップ先
          </div>
          {SEED_ARTICLES.map((m) => (
            <SourceCard key={m.id} material={m} />
          ))}
        </div>
      )}

      {tab === "history" && (
        <div>
          <div className="text-[11px] font-semibold text-[#64748b] uppercase tracking-wider mb-2.5">
            過去のキュレーション
          </div>
          {history.length === 0 ? (
            <div className="text-sm text-[#475569] py-8 text-center">
              まだ履歴がありません
            </div>
          ) : (
            [...history].reverse().map((c, i) => (
              <div key={i} className="mb-4">
                <div className="text-xs text-[#475569] mb-1.5">{c.date}</div>
                <SourceCard material={c.listening} />
                <SourceCard material={c.vocabSource} />
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
