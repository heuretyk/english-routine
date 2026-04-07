export function migrateFromV0(): void {
  if (typeof window === "undefined") return;
  if (localStorage.getItem("er-migrated-v0")) return;

  const oldDaily = localStorage.getItem("eng-daily-log");
  if (oldDaily) {
    try {
      JSON.parse(oldDaily);
      localStorage.setItem("er-daily-log", oldDaily);
    } catch {
      /* ignore corrupt data */
    }
  }

  const oldWeekly = localStorage.getItem("eng-weekly-log");
  if (oldWeekly) {
    try {
      JSON.parse(oldWeekly);
      localStorage.setItem("er-weekly-log", oldWeekly);
    } catch {
      /* ignore */
    }
  }

  localStorage.setItem("er-migrated-v0", "true");
}
