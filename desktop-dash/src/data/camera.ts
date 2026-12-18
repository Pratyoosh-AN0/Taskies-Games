export const CAMERA = {
  fov: 45,
  near: 0.1,
  far: 200,
  height: 3.4,
  distance: 10.5,
  lookHeight: 1.4,
  leadFraction: 0.18,
  minLead: 0.4,
  maxLead: 2.6,
  leadFollowLambda: 10,

  // Phase 2: vertical follow so springboard apexes stay framed on 844x390.
  verticalFollowStartY: 2.2,
  verticalFollowFactor: 0.65,
  maxVerticalOffset: 4.5,
  verticalFollowLambda: 8,
} as const;
