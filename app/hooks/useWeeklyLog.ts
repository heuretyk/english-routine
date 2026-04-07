"use client";

import { useState, useCallback, useEffect } from "react";
import * as storage from "@/app/lib/storage";
import { getWeekKey } from "@/app/lib/date-utils";
import type { WeeklyLog } from "@/app/types/log";

export function useWeeklyLog() {
  const [weeklyLog, setWeeklyLog] = useState<WeeklyLog>({});

  useEffect(() => {
    const saved = storage.get<WeeklyLog>(storage.KEYS.WEEKLY_LOG);
    if (saved) setWeeklyLog(saved);
  }, []);

  const weekKey = getWeekKey();
  const weeklyDone = !!weeklyLog[weekKey];

  const toggleWeekly = useCallback(() => {
    setWeeklyLog((prev) => {
      const updated = { ...prev, [weekKey]: !prev[weekKey] };
      storage.set(storage.KEYS.WEEKLY_LOG, updated);
      return updated;
    });
  }, [weekKey]);

  return { weeklyLog, weeklyDone, toggleWeekly };
}
