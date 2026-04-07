"use client";

import { useState, useCallback, useEffect } from "react";
import * as storage from "@/app/lib/storage";
import { getToday } from "@/app/lib/date-utils";
import type { VocabMemo } from "@/app/types/vocab";

export function useVocabMemos() {
  const [memos, setMemos] = useState<VocabMemo[]>([]);

  useEffect(() => {
    const saved = storage.get<VocabMemo[]>(storage.KEYS.VOCAB_MEMOS);
    if (saved) setMemos(saved);
  }, []);

  const today = getToday();
  const todayMemos = memos.filter((m) => m.date === today);

  const addMemo = useCallback(
    (word: string, context: string, source: string) => {
      const memo: VocabMemo = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        date: today,
        word,
        context,
        source,
        createdAt: new Date().toISOString(),
      };
      setMemos((prev) => {
        const updated = [...prev, memo];
        storage.set(storage.KEYS.VOCAB_MEMOS, updated);
        return updated;
      });
    },
    [today],
  );

  const removeMemo = useCallback((id: string) => {
    setMemos((prev) => {
      const updated = prev.filter((m) => m.id !== id);
      storage.set(storage.KEYS.VOCAB_MEMOS, updated);
      return updated;
    });
  }, []);

  return { memos, todayMemos, addMemo, removeMemo };
}
