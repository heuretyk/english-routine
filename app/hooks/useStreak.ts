"use client";

import { useMemo } from "react";
import type { DailyLog } from "@/app/types/log";

export function useStreak(log: DailyLog): number {
  return useMemo(() => {
    let streak = 0;
    const now = new Date();
    for (let i = 0; i < 365; i++) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      const entry = log[key];
      if (entry && entry.listen && entry.vocab && entry.output) {
        streak++;
      } else if (i === 0) {
        continue;
      } else {
        break;
      }
    }
    return streak;
  }, [log]);
}
