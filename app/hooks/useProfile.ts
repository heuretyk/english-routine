"use client";

import { useState, useCallback, useEffect } from "react";
import * as storage from "@/app/lib/storage";
import { migrateFromV0 } from "@/app/lib/migration";
import type { UserProfile } from "@/app/types/profile";

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isOnboarded, setIsOnboarded] = useState<boolean | null>(null);

  useEffect(() => {
    migrateFromV0();
    const p = storage.get<UserProfile>(storage.KEYS.PROFILE);
    const onboarded = storage.get<boolean>(storage.KEYS.ONBOARDED);
    setProfile(p);
    setIsOnboarded(!!onboarded);
  }, []);

  const saveProfile = useCallback((p: UserProfile) => {
    storage.set(storage.KEYS.PROFILE, p);
    storage.set(storage.KEYS.ONBOARDED, true);
    setProfile(p);
    setIsOnboarded(true);
  }, []);

  const updateProfile = useCallback(
    (updates: Partial<Pick<UserProfile, "interests" | "level" | "dailyMinutes">>) => {
      setProfile((prev) => {
        if (!prev) return prev;
        const updated = { ...prev, ...updates, updatedAt: new Date().toISOString() };
        storage.set(storage.KEYS.PROFILE, updated);
        return updated;
      });
    },
    [],
  );

  return { profile, isOnboarded, saveProfile, updateProfile };
}
