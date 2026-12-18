export const STORAGE_KEYS = {
  pb: 'desktop-dash:v1:pb',
  dailyPb: 'desktop-dash:v1:daily-pb',
  checkmarks: 'desktop-dash:v1:checkmarks',
  ghost: 'desktop-dash:v1:ghost',
  skins: 'desktop-dash:v1:skins',
  selectedSkin: 'desktop-dash:v1:selectedSkin',
  muted: 'desktop-dash:v1:muted',
  haptics: 'desktop-dash:v1:haptics',
  dailyGoals: 'desktop-dash:v1:daily-goals',
} as const;

export const CONTENT = {
  seesaw: {
    /** Maximum tilt in radians (~18 deg). Positive angle tilts right end UP. */
    maxAngleRad: 0.32,
    angularStiffness: 18,
    angularDamping: 5.5,
    torqueGain: 14,
    launchVyGain: 6.5,
    thickness: 0.35,
  },
  rollingProp: {
    radius: 0.45,
    rollSpeed: 2.2,
    bounceVy: 11.5,
    bounceVx: 3.0,
    hitCooldownSec: 0.35,
  },
  hazards: {
    /** 20% smaller hitboxes than visuals per spec. */
    hitboxScale: 0.8,
    errorPopup: {
      visualW: 1.1,
      visualH: 1.1,
    },
    loadingCircle: {
      visualRadius: 0.65,
      spinSpeedRad: 4.2,
    },
    swingingCursor: {
      visualW: 0.7,
      visualH: 0.9,
      pivotHeight: 3.6,
      ropeLength: 2.1,
      maxAngleRad: 0.75,
      periodSec: 2.6,
    },
  },
  checkmark: {
    radius: 0.38,
    baseScore: 10,
    overdriveGain: 8,
    spinSpeedRad: 2.8,
  },
  flow: {
    minMultiplier: 1,
    maxMultiplier: 5,
    nearMissMargin: 0.55,
    decaySec: 6.0,
    nearMissScore: 25,
    nearMissOverdriveGain: 18,
    slowMoScale: 0.7,
    slowMoDurationSec: 0.08,
  },
  overdrive: {
    maxCharge: 100,
    durationSec: 4.5,
    speedBonus: 2.5,
    smashScore: 50,
    postGraceSec: 0.45,
  },
  ghost: {
    sampleEveryTicks: 4, // 15 Hz at 60 Hz fixed step
    maxFrames: 900, // 60 seconds of keyframes
  },
  pbFlag: {
    height: 2.8,
  },
} as const;
