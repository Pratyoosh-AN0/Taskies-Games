import * as THREE from 'three';

export interface PbrTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

function makeCanvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function hash2d(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export function createMonolithTextures(): PbrTextureSet {
  const size = 256;
  const [albedoCanvas, aCtx] = makeCanvas(size);
  const [bumpCanvas, bCtx] = makeCanvas(size);
  const [roughCanvas, rCtx] = makeCanvas(size);

  const grad = aCtx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#5a3a2c');
  grad.addColorStop(0.45, '#7a4b35');
  grad.addColorStop(0.75, '#433530');
  grad.addColorStop(1, '#68412f');
  aCtx.fillStyle = grad;
  aCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#686868';
  rCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 420; i++) {
    const y = Math.floor(hash2d(i, 1) * size);
    const x = Math.floor(hash2d(i, 2) * size);
    const len = 18 + hash2d(i, 3) * 64;
    const bright = hash2d(i, 4) > 0.5;
    aCtx.fillStyle = bright ? 'rgba(214, 146, 98, 0.08)' : 'rgba(24, 16, 14, 0.11)';
    aCtx.fillRect(x, y, len, 1.5);

    bCtx.fillStyle = bright ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';
    bCtx.fillRect(x, y, len, 1);

    rCtx.fillStyle = bright ? 'rgba(90,90,90,0.18)' : 'rgba(170,170,170,0.15)';
    rCtx.fillRect(x, y, len, 1.5);
  }

  for (let i = 0; i < 65; i++) {
    const cx = hash2d(i, 11) * size;
    const cy = hash2d(i, 12) * size;
    const rad = 8 + hash2d(i, 13) * 24;
    const patch = aCtx.createRadialGradient(cx, cy, 1, cx, cy, rad);
    if (hash2d(i, 14) > 0.35) {
      patch.addColorStop(0, 'rgba(34, 24, 22, 0.28)');
      patch.addColorStop(1, 'rgba(34, 24, 22, 0)');
    } else {
      patch.addColorStop(0, 'rgba(182, 112, 68, 0.22)');
      patch.addColorStop(1, 'rgba(182, 112, 68, 0)');
    }
    aCtx.fillStyle = patch;
    aCtx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
  }

  aCtx.strokeStyle = 'rgba(225, 165, 120, 0.34)';
  aCtx.lineWidth = 10;
  aCtx.strokeRect(5, 5, size - 10, size - 10);

  bCtx.strokeStyle = 'rgba(220, 220, 220, 0.45)';
  bCtx.lineWidth = 8;
  bCtx.strokeRect(5, 5, size - 10, size - 10);

  rCtx.strokeStyle = 'rgba(55, 55, 55, 0.6)';
  rCtx.lineWidth = 8;
  rCtx.strokeRect(5, 5, size - 10, size - 10);

  const map = new THREE.CanvasTexture(albedoCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 4;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.anisotropy = 4;

  return { map, bumpMap, roughnessMap };
}

export function createStoneTileTextures(): PbrTextureSet {
  const size = 256;
  const [albedoCanvas, aCtx] = makeCanvas(size);
  const [bumpCanvas, bCtx] = makeCanvas(size);
  const [roughCanvas, rCtx] = makeCanvas(size);

  aCtx.fillStyle = '#474c56';
  aCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#b4b4b4';
  rCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 650; i++) {
    const x = hash2d(i, 21) * size;
    const y = hash2d(i, 22) * size;
    const s = 1 + hash2d(i, 23) * 3;
    const light = hash2d(i, 24) > 0.5;
    aCtx.fillStyle = light ? 'rgba(130, 140, 155, 0.12)' : 'rgba(20, 24, 30, 0.14)';
    aCtx.fillRect(x, y, s, s);
    bCtx.fillStyle = light ? 'rgba(200,200,200,0.16)' : 'rgba(50,50,50,0.16)';
    bCtx.fillRect(x, y, s, s);
  }

  aCtx.strokeStyle = '#252930';
  aCtx.lineWidth = 14;
  aCtx.strokeRect(7, 7, size - 14, size - 14);

  aCtx.strokeStyle = 'rgba(170, 182, 200, 0.25)';
  aCtx.lineWidth = 4;
  aCtx.strokeRect(15, 15, size - 30, size - 30);

  bCtx.strokeStyle = '#383838';
  bCtx.lineWidth = 14;
  bCtx.strokeRect(7, 7, size - 14, size - 14);

  const map = new THREE.CanvasTexture(albedoCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 4;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.anisotropy = 4;

  return { map, bumpMap, roughnessMap };
}

export function createFragileTextures(): PbrTextureSet {
  const size = 256;
  const [albedoCanvas, aCtx] = makeCanvas(size);
  const [bumpCanvas, bCtx] = makeCanvas(size);
  const [roughCanvas, rCtx] = makeCanvas(size);

  const grad = aCtx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#c67c44');
  grad.addColorStop(0.5, '#df9c60');
  grad.addColorStop(1, '#9e5d32');
  aCtx.fillStyle = grad;
  aCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#888888';
  bCtx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#505050';
  rCtx.fillRect(0, 0, size, size);

  // Etched fracture lines
  aCtx.strokeStyle = 'rgba(42, 20, 12, 0.55)';
  aCtx.lineWidth = 3;
  bCtx.strokeStyle = '#262626';
  bCtx.lineWidth = 4;

  const cracks = [
    [24, 24, 118, 126, 224, 96],
    [118, 126, 86, 228, 206, 226],
    [200, 32, 134, 108, 166, 178],
  ];
  for (const c of cracks) {
    aCtx.beginPath();
    aCtx.moveTo(c[0], c[1]);
    aCtx.lineTo(c[2], c[3]);
    aCtx.lineTo(c[4], c[5]);
    aCtx.stroke();

    bCtx.beginPath();
    bCtx.moveTo(c[0], c[1]);
    bCtx.lineTo(c[2], c[3]);
    bCtx.lineTo(c[4], c[5]);
    bCtx.stroke();
  }

  aCtx.strokeStyle = 'rgba(255, 220, 180, 0.45)';
  aCtx.lineWidth = 10;
  aCtx.strokeRect(5, 5, size - 10, size - 10);

  const map = new THREE.CanvasTexture(albedoCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 4;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.anisotropy = 4;

  return { map, bumpMap, roughnessMap };
}

export function createBackdropTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256);
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#1e1924');
  grad.addColorStop(0.5, '#131018');
  grad.addColorStop(1, '#09070c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const radial = ctx.createRadialGradient(128, 108, 10, 128, 108, 140);
  radial.addColorStop(0, 'rgba(198, 112, 62, 0.14)');
  radial.addColorStop(1, 'rgba(198, 112, 62, 0)');
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
