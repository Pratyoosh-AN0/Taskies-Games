import * as THREE from 'three';
import type { ThemeDef, ThemeId } from './ThemeConfig';

export interface PbrMapSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

export interface ThemeTextureBundle {
  turf: PbrMapSet;
  rail: PbrMapSet;
  water: THREE.CanvasTexture;
  sky: THREE.CanvasTexture;
  desk: THREE.CanvasTexture;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function configureTexture(
  canvas: HTMLCanvasElement,
  repeatX: number,
  repeatY: number,
  anisotropy: number,
  isColor: boolean,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = anisotropy;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  return tex;
}

function createTurfMaps(theme: ThemeDef, anisotropy: number): PbrMapSet {
  const size = 512;
  const [albedoC, aCtx] = makeCanvas(size, size);
  const [bumpC, bCtx] = makeCanvas(size, size);
  const [roughC, rCtx] = makeCanvas(size, size);

  // Subtle ~8% tonal mowing stripes (classic Miniclip fairway)
  const stripeW = size / 2;
  for (let i = 0; i < 2; i++) {
    aCtx.fillStyle = i % 2 === 0 ? theme.turfLight : theme.turfDark;
    aCtx.fillRect(i * stripeW, 0, stripeW, size);
  }
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#cfcfcf';
  rCtx.fillRect(0, 0, size, size);

  // Fine deterministic grass micro-grain
  let seed = 1337;
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 5500; i++) {
    const x = Math.floor(nextRand() * size);
    const y = Math.floor(nextRand() * size);
    const bright = nextRand() > 0.5;
    aCtx.fillStyle = bright ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.05)';
    aCtx.fillRect(x, y, 2, 4);
    bCtx.fillStyle = bright ? '#989898' : '#686868';
    bCtx.fillRect(x, y, 2, 3);
    rCtx.fillStyle = bright ? '#dcdcdc' : '#bdbdbd';
    rCtx.fillRect(x, y, 2, 3);
  }

  return {
    map: configureTexture(albedoC, 4, 3, anisotropy, true),
    bumpMap: configureTexture(bumpC, 4, 3, anisotropy, false),
    roughnessMap: configureTexture(roughC, 4, 3, anisotropy, false),
  };
}

function createRailMaps(theme: ThemeDef, anisotropy: number): PbrMapSet {
  const size = 512;
  const [albedoC, aCtx] = makeCanvas(size, size);
  const [bumpC, bCtx] = makeCanvas(size, size);
  const [roughC, rCtx] = makeCanvas(size, size);

  aCtx.fillStyle = theme.railBase;
  aCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  if (theme.railStyle === 'limestone' || theme.railStyle === 'travertine') {
    rCtx.fillStyle = '#b8b8b8';
    rCtx.fillRect(0, 0, size, size);
    const rows = 4;
    const cols = 4;
    const bh = size / rows;
    const bw = size / cols;
    aCtx.strokeStyle = theme.railGrain;
    aCtx.lineWidth = 4;
    bCtx.strokeStyle = '#383838';
    bCtx.lineWidth = 5;
    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (bw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const bx = c * bw + offset;
        const by = r * bh;
        aCtx.strokeRect(bx, by, bw, bh);
        bCtx.strokeRect(bx, by, bw, bh);
      }
    }
  } else {
    rCtx.fillStyle = '#787878';
    rCtx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y += 6) {
      const alpha = 0.14 + Math.sin(y * 0.09) * 0.08;
      aCtx.fillStyle = theme.railGrain;
      aCtx.globalAlpha = alpha;
      aCtx.fillRect(0, y, size, 3);
      bCtx.fillStyle = y % 12 === 0 ? '#686868' : '#969696';
      bCtx.fillRect(0, y, size, 2);
    }
    aCtx.globalAlpha = 1;
  }

  return {
    map: configureTexture(albedoC, 3, 1, anisotropy, true),
    bumpMap: configureTexture(bumpC, 3, 1, anisotropy, false),
    roughnessMap: configureTexture(roughC, 3, 1, anisotropy, false),
  };
}

function createWaterMap(theme: ThemeDef, anisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const [c, ctx] = makeCanvas(size, size);
  ctx.fillStyle = theme.waterColor;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = theme.waterShallow;
  ctx.globalAlpha = 0.42;
  ctx.lineWidth = 3;
  for (let i = 0; i < 16; i++) {
    const cx = ((i * 73) % size);
    const cy = ((i * 41) % size);
    ctx.beginPath();
    ctx.ellipse(cx, cy, 26 + (i % 3) * 8, 12 + (i % 2) * 5, (i * 0.5) % Math.PI, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return configureTexture(c, 2, 4, anisotropy, true);
}

/** Wide wood planks with long wandering grain, tinted by the theme's desk colour. */
function createDeskTexture(theme: ThemeDef, anisotropy: number): THREE.CanvasTexture {
  const size = 1024;
  const [c, ctx] = makeCanvas(size, size);
  ctx.fillStyle = theme.groundColor;
  ctx.fillRect(0, 0, size, size);
  let seed = 90210;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const planks = 4;
  const ph = size / planks;
  for (let k = 0; k < planks; k++) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, k * ph, size, ph);
    ctx.clip();
    ctx.fillStyle = rnd() > 0.5 ? `rgba(255,235,205,${0.03 + rnd() * 0.07})` : `rgba(20,8,0,${0.03 + rnd() * 0.1})`;
    ctx.fillRect(0, k * ph, size, ph);
    for (let i = 0; i < 70; i++) {
      const y = k * ph + rnd() * ph, amp = 2 + rnd() * 9, phase = rnd() * 6.28, w = 1 + Math.floor(rnd() * 2);
      ctx.strokeStyle = rnd() > 0.35 ? `rgba(25,10,2,${0.05 + rnd() * 0.16})` : `rgba(255,228,190,${0.03 + rnd() * 0.08})`;
      ctx.lineWidth = 0.6 + rnd() * 2.2;
      ctx.beginPath();
      for (let x = 0; x <= size; x += 16) {
        const yy = y + Math.sin((x / size) * 6.2832 * w + phase) * amp;
        if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(15,6,0,0.5)';
    ctx.fillRect(0, k * ph, size, 2.5);
    ctx.restore();
  }
  return configureTexture(c, 7, 7, anisotropy, true);
}

function createSkyTexture(theme: ThemeDef): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(64, 256);
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.0, theme.skyTop);
  grad.addColorStop(0.55, theme.skyHorizon);
  grad.addColorStop(1.0, theme.fogColor);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createGolfBallDimpleBump(anisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const [c, ctx] = makeCanvas(size, size);
  ctx.fillStyle = '#d4d4d4';
  ctx.fillRect(0, 0, size, size);
  for (let y = 12; y < size; y += 24) {
    const off = ((y / 24) | 0) % 2 === 0 ? 0 : 12;
    for (let x = 12 + off; x < size; x += 24) {
      const g = ctx.createRadialGradient(x, y, 1, x, y, 8.5);
      g.addColorStop(0, '#444444');
      g.addColorStop(0.75, '#7a7a7a');
      g.addColorStop(1, '#d4d4d4');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, 8.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  return configureTexture(c, 3, 2, anisotropy, false);
}

/**
 * Caches procedural PBR texture bundles per theme so switching themes or holes
 * never leaks GPU textures.
 */
export class PbrTextureLibrary {
  private readonly cache = new Map<ThemeId, ThemeTextureBundle>();
  readonly ballDimpleBump: THREE.CanvasTexture;
  private readonly anisotropy: number;

  constructor(renderer: THREE.WebGLRenderer) {
    this.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    this.ballDimpleBump = createGolfBallDimpleBump(this.anisotropy);
  }

  getThemeBundle(theme: ThemeDef): ThemeTextureBundle {
    let bundle = this.cache.get(theme.id);
    if (!bundle) {
      bundle = {
        turf: createTurfMaps(theme, this.anisotropy),
        rail: createRailMaps(theme, this.anisotropy),
        water: createWaterMap(theme, this.anisotropy),
        sky: createSkyTexture(theme),
        desk: createDeskTexture(theme, this.anisotropy),
      };
      this.cache.set(theme.id, bundle);
    }
    return bundle;
  }

  dispose(): void {
    this.ballDimpleBump.dispose();
    for (const bundle of this.cache.values()) {
      bundle.turf.map.dispose();
      bundle.turf.bumpMap.dispose();
      bundle.turf.roughnessMap.dispose();
      bundle.rail.map.dispose();
      bundle.rail.bumpMap.dispose();
      bundle.rail.roughnessMap.dispose();
      bundle.water.dispose();
      bundle.sky.dispose();
      bundle.desk.dispose();
    }
    this.cache.clear();
  }
}
