export type DailyGoalId =
  | 'reach-speed-950'
  | 'endless-stages-5'
  | 'finish-daily'
  | 'earn-silver-medal'
  | 'chain-boosts-3';

export interface DailyGoalDef {
  id: DailyGoalId;
  label: string;
  target: number;
}

export const DAILY_GOAL_POOL: DailyGoalDef[] = [
  { id: 'reach-speed-950', label: 'Hit 950 u/s top speed', target: 950 },
  { id: 'endless-stages-5', label: 'Reach Stage 5 in Endless', target: 5 },
  { id: 'finish-daily', label: 'Finish today’s Daily Surf', target: 1 },
  { id: 'earn-silver-medal', label: 'Earn Silver+ medal on a course', target: 1 },
  { id: 'chain-boosts-3', label: 'Hit 3 boost rings in one run', target: 3 },
];
