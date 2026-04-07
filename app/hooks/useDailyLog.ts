"use client";

import { useState, useCallback, useEffect } from "react";
import * as storage from "@/app/lib/storage";
import { getToday } from "@/app/lib/date-utils";
import type { DailyLog, DailyTaskState } from "@/app/types/log";

const EMPTY: DailyTaskState = { listen: false, vocab: false, output: false };

export function useDailyLog() {
  const [log, setLog] = useState<DailyLog>({});

  useEffect(() => {
    const saved = storage.get<DailyLog>(storage.KEYS.DAILY_LOG);
    if (saved) setLog(saved);
  }, []);

  const today = getToday();
  const todayState: DailyTaskState = log[today] || EMPTY;
  const todayDone = (["listen", "vocab", "output"] as const).filter(
    (k) => todayState[k],
  ).length;

  const toggle = useCallback(
    (taskId: keyof DailyTaskState) => {
      setLog((prev) => {
        const current = prev[today] || { ...EMPTY };
        const updated = {
          ...prev,
          [today]: { ...current, [taskId]: !current[taskId] },
        };
        storage.set(storage.KEYS.DAILY_LOG, updated);
        return updated;
      });
    },
    [today],
  );

  return { log, todayState, todayDone, toggle };
}
