import type { SafeStorage } from '@shell/headless';

export interface StageSplitResult {
  stage: number;
  time: number;
  delta: number | null;
}

export interface FinishSummary {
  finalTime: number;
  pbTime: number | null;
  delta: number | null;
  isNewPb: boolean;
  topSpeedUnits: number;
  splits: StageSplitResult[];
  practiceMode: boolean;
}

function isNumberRecord(v: unknown): v is Record<string, number> {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  for (const val of Object.values(v)) {
    if (typeof val !== 'number' || !Number.isFinite(val)) return false;
  }
  return true;
}

export class SplitTracker {
  private readonly pbKey: string;
  private readonly splitsKey: string;
  private pbTime: number | null;
  private pbSplits: Record<string, number>;
  private currentSplits: StageSplitResult[] = [];

  constructor(
    private readonly storage: SafeStorage,
    courseId: string,
  ) {
    this.pbKey = `sky-surf:v1:pb:${courseId}`;
    this.splitsKey = `sky-surf:v1:splits:${courseId}`;

    const rawPb = this.storage.getJson<number | null>(
      this.pbKey,
      null,
      (v): v is number | null => v === null || (typeof v === 'number' && Number.isFinite(v) && v > 0),
    );
    this.pbTime = rawPb;
    this.pbSplits = this.storage.getJson<Record<string, number>>(this.splitsKey, {}, isNumberRecord);
  }

  getPbTime(): number | null {
    return this.pbTime;
  }

  resetRun(): void {
    this.currentSplits = [];
  }

  recordStageSplit(stage: number, elapsedSec: number, practiceMode: boolean): StageSplitResult {
    const key = String(stage);
    const saved = !practiceMode ? this.pbSplits[key] : undefined;
    const delta = typeof saved === 'number' ? elapsedSec - saved : null;
    const result: StageSplitResult = { stage, time: elapsedSec, delta };
    this.currentSplits.push(result);
    return result;
  }

  finishRun(
    finalTime: number,
    topSpeedUnits: number,
    practiceMode: boolean,
  ): FinishSummary {
    if (practiceMode) {
      return {
        finalTime,
        pbTime: this.pbTime,
        delta: null,
        isNewPb: false,
        topSpeedUnits,
        splits: this.currentSplits.slice(),
        practiceMode: true,
      };
    }

    const prevPb = this.pbTime;
    const delta = prevPb !== null ? finalTime - prevPb : null;
    const isNewPb = prevPb === null || finalTime < prevPb;

    if (isNewPb) {
      this.pbTime = finalTime;
      const nextSplits: Record<string, number> = { ...this.pbSplits };
      for (const s of this.currentSplits) {
        nextSplits[String(s.stage)] = s.time;
      }
      this.pbSplits = nextSplits;
      this.storage.setJson(this.pbKey, finalTime);
      this.storage.setJson(this.splitsKey, nextSplits);
    }

    return {
      finalTime,
      pbTime: this.pbTime,
      delta,
      isNewPb,
      topSpeedUnits,
      splits: this.currentSplits.slice(),
      practiceMode: false,
    };
  }
}
