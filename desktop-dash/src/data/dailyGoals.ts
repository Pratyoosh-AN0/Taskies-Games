export type DailyGoalKind =
  | 'collect-checkmarks'
  | 'double-jumps'
  | 'reach-distance'
  | 'near-misses'
  | 'slam-landings'
  | 'claim-checkpoint';

export interface DailyGoalDef {
  id: string;
  kind: DailyGoalKind;
  target: number;
  label: string;
  /** If true, tracks best single-run value; otherwise accumulates across runs on that UTC day. */
  perRun?: boolean;
}

export const DAILY_GOAL_POOL: readonly DailyGoalDef[] = [
  {
    id: 'marks-40',
    kind: 'collect-checkmarks',
    target: 40,
    label: 'Collect 40 checkmarks',
  },
  {
    id: 'double-10',
    kind: 'double-jumps',
    target: 10,
    label: 'Double jump 10 times',
  },
  {
    id: 'dist-350',
    kind: 'reach-distance',
    target: 350,
    label: 'Reach 350 u in one run',
    perRun: true,
  },
  {
    id: 'nearmiss-5',
    kind: 'near-misses',
    target: 5,
    label: 'Score 5 near misses',
  },
  {
    id: 'slam-8',
    kind: 'slam-landings',
    target: 8,
    label: 'Land 8 Slams',
  },
  {
    id: 'checkpoint-1',
    kind: 'claim-checkpoint',
    target: 1,
    label: 'Reach a checkpoint flag',
  },
] as const;

export const DAILY_GOALS_COUNT = 3;
