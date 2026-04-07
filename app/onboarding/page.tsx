"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useProfile } from "@/app/hooks/useProfile";
import { InterestPicker } from "@/app/components/InterestPicker";
import { LevelSelector } from "@/app/components/LevelSelector";
import type { UserProfile } from "@/app/types/profile";

export default function OnboardingPage() {
  const router = useRouter();
  const { saveProfile } = useProfile();
  const [step, setStep] = useState(1);
  const [interests, setInterests] = useState<string[]>([]);
  const [level, setLevel] = useState<UserProfile["level"]>("intermediate");

  const handleComplete = () => {
    const profile: UserProfile = {
      version: 1,
      interests,
      level,
      dailyMinutes: 30,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    saveProfile(profile);
    router.replace("/");
  };

  return (
    <div className="min-h-[80vh] flex flex-col">
      {/* Progress dots */}
      <div className="flex justify-center gap-2 mb-8 mt-4">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={`w-2 h-2 rounded-full transition-colors ${
              s === step
                ? "bg-[#4ade80]"
                : s < step
                  ? "bg-[#166534]"
                  : "bg-[#1e293b]"
            }`}
          />
        ))}
      </div>

      <h1 className="text-2xl font-bold text-[#f8fafc] mb-1">
        {step === 1 && "興味を選ぶ"}
        {step === 2 && "レベルを選ぶ"}
        {step === 3 && "準備完了"}
      </h1>
      <p className="text-xs text-[#64748b] mb-6">
        {step === 1 && "あなたの興味に合った英語素材をAIが毎日選びます"}
        {step === 2 && "レベルに合った難易度の素材を選定します"}
        {step === 3 && "毎日30分、開くだけで始められます"}
      </p>

      <div className="flex-1">
        {step === 1 && (
          <InterestPicker selected={interests} onChange={setInterests} />
        )}

        {step === 2 && <LevelSelector selected={level} onChange={setLevel} />}

        {step === 3 && (
          <div className="bg-[#0f172a] rounded-xl border border-[#1e293b] p-5">
            <div className="text-[10px] font-semibold text-[#475569] uppercase tracking-widest mb-4">
              あなたのルーティン
            </div>

            <div className="mb-4">
              <div className="text-xs text-[#64748b] mb-2">興味</div>
              <div className="flex flex-wrap gap-1.5">
                {interests.map((id) => (
                  <span
                    key={id}
                    className="px-2.5 py-1 bg-[#052e16] text-[#4ade80] rounded-lg text-xs font-medium"
                  >
                    {id}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <div className="text-xs text-[#64748b] mb-1">レベル</div>
              <div className="text-sm text-[#e2e8f0] font-medium capitalize">
                {level}
              </div>
            </div>

            <div className="border-t border-[#1e293b] pt-3 mt-3">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-[#64748b]">① リスニング</span>
                <span className="text-[#94a3b8]">15 min</span>
              </div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-[#64748b]">② 単語ピックアップ</span>
                <span className="text-[#94a3b8]">10 min</span>
              </div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-[#64748b]">③ 独り言アウトプット</span>
                <span className="text-[#94a3b8]">5 min</span>
              </div>
              <div className="flex justify-between text-xs mt-3 pt-2 border-t border-[#1e293b]">
                <span className="text-[#94a3b8] font-semibold">合計</span>
                <span className="text-[#4ade80] font-bold">30 min/day</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex gap-3 mt-8 pb-8">
        {step > 1 && (
          <button
            onClick={() => setStep((s) => s - 1)}
            className="flex-1 py-3.5 bg-[#1e293b] text-[#94a3b8] rounded-xl text-sm font-semibold"
          >
            戻る
          </button>
        )}
        {step < 3 && (
          <button
            onClick={() => setStep((s) => s + 1)}
            disabled={step === 1 && interests.length < 3}
            className="flex-1 py-3.5 bg-[#4ade80] text-[#020617] rounded-xl text-sm font-bold disabled:opacity-30 transition-opacity"
          >
            次へ
          </button>
        )}
        {step === 3 && (
          <button
            onClick={handleComplete}
            className="flex-1 py-3.5 bg-[#4ade80] text-[#020617] rounded-xl text-sm font-bold"
          >
            始める
          </button>
        )}
      </div>
    </div>
  );
}
