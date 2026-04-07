"use client";

import { useRouter } from "next/navigation";
import { useProfile } from "@/app/hooks/useProfile";
import { useVocabMemos } from "@/app/hooks/useVocabMemos";
import { InterestPicker } from "@/app/components/InterestPicker";
import { LevelSelector } from "@/app/components/LevelSelector";
import * as storage from "@/app/lib/storage";
import { getToday } from "@/app/lib/date-utils";
import type { UserProfile } from "@/app/types/profile";

export default function SettingsPage() {
  const router = useRouter();
  const { profile, updateProfile } = useProfile();
  const { memos } = useVocabMemos();

  const handleExport = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      version: 1,
      profile: storage.get(storage.KEYS.PROFILE),
      dailyLog: storage.get(storage.KEYS.DAILY_LOG),
      weeklyLog: storage.get(storage.KEYS.WEEKLY_LOG),
      curationHistory: storage.get(storage.KEYS.CURATION_HISTORY),
      vocabMemos: storage.get(storage.KEYS.VOCAB_MEMOS),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `english-routine-export-${getToday()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const data = JSON.parse(ev.target?.result as string);
          if (data.profile) storage.set(storage.KEYS.PROFILE, data.profile);
          if (data.dailyLog)
            storage.set(storage.KEYS.DAILY_LOG, data.dailyLog);
          if (data.weeklyLog)
            storage.set(storage.KEYS.WEEKLY_LOG, data.weeklyLog);
          if (data.curationHistory)
            storage.set(storage.KEYS.CURATION_HISTORY, data.curationHistory);
          if (data.vocabMemos)
            storage.set(storage.KEYS.VOCAB_MEMOS, data.vocabMemos);
          storage.set(storage.KEYS.ONBOARDED, true);
          window.location.reload();
        } catch {
          alert("ファイルの読み込みに失敗しました");
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const handleReset = () => {
    if (!confirm("全データをリセットしますか？この操作は取り消せません。")) return;
    Object.values(storage.KEYS).forEach((key) => storage.remove(key));
    // Clear curation cache
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const key = localStorage.key(i);
      if (key?.startsWith("er-")) localStorage.removeItem(key);
    }
    router.replace("/onboarding");
  };

  if (!profile) {
    return (
      <div className="text-sm text-[#475569] py-8 text-center">
        読み込み中...
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-[28px] font-bold tracking-tight text-[#f8fafc] mb-5">
        設定
      </h1>

      {/* Interests */}
      <div className="mb-8">
        <div className="text-[11px] font-semibold text-[#64748b] uppercase tracking-wider mb-3">
          興味ジャンル
        </div>
        <InterestPicker
          selected={profile.interests}
          onChange={(interests) => updateProfile({ interests })}
        />
      </div>

      {/* Level */}
      <div className="mb-8">
        <div className="text-[11px] font-semibold text-[#64748b] uppercase tracking-wider mb-3">
          レベル
        </div>
        <LevelSelector
          selected={profile.level}
          onChange={(level) => updateProfile({ level })}
        />
      </div>

      {/* Vocab stats */}
      <div className="mb-8">
        <div className="text-[11px] font-semibold text-[#64748b] uppercase tracking-wider mb-3">
          単語メモ
        </div>
        <div className="bg-[#0f172a] rounded-xl border border-[#1e293b] p-4">
          <div className="text-2xl font-bold text-[#4ade80]">
            {memos.length}
          </div>
          <div className="text-xs text-[#64748b]">個の単語を記録済み</div>
        </div>
      </div>

      {/* Data management */}
      <div className="mb-8">
        <div className="text-[11px] font-semibold text-[#64748b] uppercase tracking-wider mb-3">
          データ管理
        </div>
        <div className="flex flex-col gap-2">
          <button
            onClick={handleExport}
            className="w-full py-3 bg-[#0f172a] border border-[#1e293b] rounded-xl text-sm text-[#94a3b8] font-medium"
          >
            📤 データエクスポート
          </button>
          <button
            onClick={handleImport}
            className="w-full py-3 bg-[#0f172a] border border-[#1e293b] rounded-xl text-sm text-[#94a3b8] font-medium"
          >
            📥 データインポート
          </button>
          <button
            onClick={handleReset}
            className="w-full py-3 bg-[#0f172a] border border-[#450a0a] rounded-xl text-sm text-[#ef4444] font-medium mt-4"
          >
            全データリセット
          </button>
        </div>
      </div>
    </div>
  );
}
