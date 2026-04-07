"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useProfile } from "@/app/hooks/useProfile";
import { useDailyLog } from "@/app/hooks/useDailyLog";
import { useWeeklyLog } from "@/app/hooks/useWeeklyLog";
import { useStreak } from "@/app/hooks/useStreak";
import { useCuration } from "@/app/hooks/useCuration";
import { useVocabMemos } from "@/app/hooks/useVocabMemos";
import { getToday } from "@/app/lib/date-utils";
import { StatsRow } from "@/app/components/StatsRow";
import { Heatmap } from "@/app/components/Heatmap";
import { ListeningTask } from "@/app/components/ListeningTask";
import { VocabTask } from "@/app/components/VocabTask";
import { OutputTask } from "@/app/components/OutputTask";
import { WeeklyTask } from "@/app/components/WeeklyTask";
import { NotDoingSection } from "@/app/components/NotDoingSection";
import { ShareButton } from "@/app/components/ShareButton";

export default function TodayPage() {
  const router = useRouter();
  const { profile, isOnboarded } = useProfile();
  const { log, todayState, todayDone, toggle } = useDailyLog();
  const { weeklyDone, toggleWeekly } = useWeeklyLog();
  const streak = useStreak(log);
  const { curation, isLoading } = useCuration(profile);
  const { todayMemos, addMemo, removeMemo } = useVocabMemos();

  useEffect(() => {
    if (isOnboarded === false) {
      router.replace("/onboarding");
    }
  }, [isOnboarded, router]);

  if (isOnboarded === null || isLoading || !curation) {
    return (
      <div>
        <div className="flex justify-between items-baseline mb-4">
          <h1 className="text-[28px] font-bold tracking-tight text-[#f8fafc]">
            English
          </h1>
          <span className="text-[13px] text-[#475569] tabular-nums">
            {getToday()}
          </span>
        </div>
        <div className="flex items-center justify-center h-40 text-[#475569] text-sm">
          読み込み中...
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-baseline mb-4">
        <h1 className="text-[28px] font-bold tracking-tight text-[#f8fafc]">
          English
        </h1>
        <span className="text-[13px] text-[#475569] tabular-nums">
          {getToday()}
        </span>
      </div>

      <StatsRow
        todayDone={todayDone}
        streak={streak}
        minPerDay={profile?.dailyMinutes ?? 30}
      />
      <Heatmap log={log} />
      <ShareButton streak={streak} />

      <ListeningTask
        done={todayState.listen}
        material={curation.listening}
        onToggle={() => toggle("listen")}
      />
      <VocabTask
        done={todayState.vocab}
        material={curation.vocabSource}
        todayMemos={todayMemos}
        onToggle={() => toggle("vocab")}
        onAddMemo={addMemo}
        onRemoveMemo={removeMemo}
      />
      <OutputTask
        done={todayState.output}
        prompt={curation.prompt}
        onToggle={() => toggle("output")}
      />
      <WeeklyTask
        done={weeklyDone}
        material={curation.weekly}
        onToggle={toggleWeekly}
      />
      <NotDoingSection />
    </div>
  );
}
