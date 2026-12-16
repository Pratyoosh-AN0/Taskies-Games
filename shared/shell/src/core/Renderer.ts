import * as THREE from 'three';

export interface RendererOptions {
  antialias?: boolean;
  toneMapping?: THREE.ToneMapping;
  toneMappingExposure?: number;
  shadows?: boolean;
}

export function createRenderer(
  canvas: HTMLCanvasElement,
  options: RendererOptions = {},
): THREE.WebGLRenderer {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: options.antialias ?? true,
    alpha: false,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = options.toneMapping ?? THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = options.toneMappingExposure ?? 1.05;
  if (options.shadows === true) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
  } else {
    renderer.shadowMap.enabled = false;
  }
  return renderer;
}

export function resizeRenderer(
  renderer: THREE.WebGLRenderer,
  maxDpr = 2,
  onResize?: (cssWidth: number, cssHeight: number) => void,
): boolean {
  const canvas = renderer.domElement;
  const cssWidth = Math.max(1, Math.floor(canvas.clientWidth));
  const cssHeight = Math.max(1, Math.floor(canvas.clientHeight));
  const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), Math.max(1, maxDpr));
  const bufferWidth = Math.max(1, Math.floor(cssWidth * dpr));
  const bufferHeight = Math.max(1, Math.floor(cssHeight * dpr));
  const needsResize =
    canvas.width !== bufferWidth ||
    canvas.height !== bufferHeight ||
    renderer.getPixelRatio() !== dpr;

  if (needsResize) {
    renderer.setPixelRatio(dpr);
    renderer.setSize(cssWidth, cssHeight, false);
    onResize?.(cssWidth, cssHeight);
  }

  return needsResize;
}
