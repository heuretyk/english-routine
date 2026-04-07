const KEYS = {
  PROFILE: "er-profile",
  DAILY_LOG: "er-daily-log",
  WEEKLY_LOG: "er-weekly-log",
  CURATION_PREFIX: "er-curation-",
  CURATION_HISTORY: "er-curation-history",
  VOCAB_MEMOS: "er-vocab-memos",
  ONBOARDED: "er-onboarded",
  INSTALL_DISMISSED: "er-install-dismissed",
} as const;

export { KEYS };

export function get<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function set(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

export function remove(key: string): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(key);
}
