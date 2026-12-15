import * as THREE from 'three';

function hash2(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function createCanvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function makeTexture(canvas: HTMLCanvasElement, repeatX: number, repeatY: number, srgb: boolean): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export interface ProceduralTextureSet {
  tableMap: THREE.CanvasTexture;
  tableBump: THREE.CanvasTexture;
  tileMap: THREE.CanvasTexture;
  dispose(): void;
}

export function createProceduralTextures(): ProceduralTextureSet {
  // 1. Deep Warm Walnut Tabletop Diffuse + Bump (256x256)
  const [tableCanvas, tctx] = createCanvas(256);
  const [bumpCanvas, bctx] = createCanvas(256);
  tctx.fillStyle = '#6E452B';
  tctx.fillRect(0, 0, 256, 256);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 256, 256);

  // Plank seams & subtle oak grain waves
  for (let y = 0; y < 256; y += 64) {
    tctx.fillStyle = 'rgba(43, 27, 18, 0.25)';
    tctx.fillRect(0, y, 256, 2);
    bctx.fillStyle = '#383838';
    bctx.fillRect(0, y, 256, 2);
  }

  for (let i = 0; i < 420; i += 1) {
    const y = (i / 420) * 256;
    const h = 1 + hash2(i, 7) * 2.2;
    const shade = hash2(i, 13);
    const alpha = 0.04 + shade * 0.08;
    tctx.fillStyle = shade > 0.5 ? `rgba(196, 138, 92, ${alpha})` : `rgba(68, 40, 22, ${alpha})`;
    bctx.fillStyle = shade > 0.5 ? 'rgba(180,180,180,0.12)' : 'rgba(90,90,90,0.12)';
    tctx.beginPath();
    bctx.beginPath();
    for (let x = 0; x <= 256; x += 16) {
      const wave = Math.sin((x / 256) * Math.PI * 2 + hash2(i, 3) * 6) * 2.5;
      if (x === 0) {
        tctx.moveTo(x, y + wave);
        bctx.moveTo(x, y + wave);
      } else {
        tctx.lineTo(x, y + wave);
        bctx.lineTo(x, y + wave);
      }
    }
    tctx.lineWidth = h;
    bctx.lineWidth = h;
    tctx.strokeStyle = tctx.fillStyle;
    bctx.strokeStyle = bctx.fillStyle;
    tctx.stroke();
    bctx.stroke();
  }

  // 2. Painted-wood tile grain (128x128 neutral so instanceColor multiplies cleanly)
  const [tileCanvas, gctx] = createCanvas(128);
  gctx.fillStyle = '#f2f2ee';
  gctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 90; i += 1) {
    const y = hash2(i, 21) * 128;
    const alpha = 0.03 + hash2(i, 31) * 0.04;
    gctx.fillStyle = hash2(i, 41) > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(43,45,66,${alpha})`;
    gctx.fillRect(0, y, 128, 1.5);
  }
  // Subtle dark chamfer border for crisp wood-block depth
  gctx.strokeStyle = 'rgba(30, 32, 48, 0.16)';
  gctx.lineWidth = 4;
  gctx.strokeRect(2, 2, 124, 124);

  const tableMap = makeTexture(tableCanvas, 10, 10, true);
  const tableBump = makeTexture(bumpCanvas, 10, 10, false);
  const tileMap = makeTexture(tileCanvas, 1, 1, true);

  return {
    tableMap,
    tableBump,
    tileMap,
    dispose() {
      tableMap.dispose();
      tableBump.dispose();
      tileMap.dispose();
    },
  };
}
