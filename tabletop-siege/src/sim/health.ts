export type HealthBand = 'green' | 'yellow' | 'red';

export const HEALTH_HEX: Record<HealthBand, number> = {
  green: 0x57cc59,
  yellow: 0xffc857,
  red: 0xff4d6d,
};

export function healthFrac(hp: number, maxHp: number): number {
  if (maxHp <= 0) return 0;
  return Math.max(0, Math.min(1, hp / maxHp));
}

export function healthColor(frac: number): HealthBand {
  if (frac > 0.6) return 'green';
  if (frac > 0.3) return 'yellow';
  return 'red';
}
