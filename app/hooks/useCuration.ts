"use client";

import { useState, useEffect } from "react";
import * as storage from "@/app/lib/storage";
import { getToday } from "@/app/lib/date-utils";
import {
  pickFallbackListening,
  pickFallbackArticle,
  pickFallbackPrompt,
  SEED_WEEKLY,
} from "@/app/lib/constants";
import type { DailyCuration } from "@/app/types/curation";
import type { UserProfile } from "@/app/types/profile";

function hashProfile(p: UserProfile): string {
  return `${p.interests.sort().join(",")}-${p.level}`;
}

function buildFallbackCuration(profile: UserProfile): DailyCuration {
  const today = getToday();
  const history =
    storage.get<DailyCuration[]>(storage.KEYS.CURATION_HISTORY) || [];
  const recentIds = history.slice(-14).flatMap((c) => [
    c.listening.id,
    c.vocabSource.id,
  ]);

  const dayOfWeek = new Date().getDay();
  const weeklyIdx =
    (new Date().getFullYear() * 52 + Math.ceil(new Date().getDate() / 7)) %
    SEED_WEEKLY.length;

  return {
    date: today,
    profileHash: hashProfile(profile),
    listening: pickFallbackListening(profile.interests, recentIds),
    vocabSource: pickFallbackArticle(profile.interests, recentIds),
    prompt: pickFallbackPrompt(),
    weekly: dayOfWeek === 0 ? SEED_WEEKLY[weeklyIdx] : null,
    generatedAt: new Date().toISOString(),
  };
}

export function useCuration(profile: UserProfile | null) {
  const [curation, setCuration] = useState<DailyCuration | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAI, setIsAI] = useState(false);

  useEffect(() => {
    if (!profile) return;

    const today = getToday();
    const cacheKey = `${storage.KEYS.CURATION_PREFIX}${today}`;
    const ph = hashProfile(profile);

    // Check cache
    const cached = storage.get<DailyCuration>(cacheKey);
    if (cached && cached.profileHash === ph) {
      setCuration(cached);
      setIsAI(!!cached.generatedAt && cached.generatedAt.includes("ai"));
      setIsLoading(false);
      return;
    }

    // Try API
    const fetchCuration = async () => {
      try {
        const history =
          storage.get<DailyCuration[]>(storage.KEYS.CURATION_HISTORY) || [];
        const recentIds = history.slice(-14).flatMap((c) => [
          c.listening.id,
          c.vocabSource.id,
        ]);

        const res = await fetch("/api/curate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            interests: profile.interests,
            level: profile.level,
            recentIds,
            dayOfWeek: new Date().getDay(),
          }),
        });

        if (!res.ok) throw new Error("API failed");

        const data: DailyCuration = await res.json();
        data.profileHash = ph;

        storage.set(cacheKey, data);
        history.push(data);
        if (history.length > 90) history.splice(0, history.length - 90);
        storage.set(storage.KEYS.CURATION_HISTORY, history);

        setCuration(data);
        setIsAI(true);
      } catch {
        // Fallback
        const fallback = buildFallbackCuration(profile);
        storage.set(cacheKey, fallback);
        setCuration(fallback);
        setIsAI(false);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCuration();
  }, [profile]);

  return { curation, isLoading, isAI };
}
