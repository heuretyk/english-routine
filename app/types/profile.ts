export interface UserProfile {
  version: 1;
  interests: string[];
  level: "beginner" | "intermediate" | "advanced";
  dailyMinutes: number;
  createdAt: string;
  updatedAt: string;
}
