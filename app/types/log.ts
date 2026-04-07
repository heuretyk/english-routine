export interface DailyTaskState {
  listen: boolean;
  vocab: boolean;
  output: boolean;
}

export interface DailyLog {
  [dateKey: string]: DailyTaskState;
}

export interface WeeklyLog {
  [weekKey: string]: boolean;
}
