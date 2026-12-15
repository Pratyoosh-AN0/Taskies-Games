import type { TutorialId } from '../data/tutorials';

const LOOP_MS = 3000;
const STATIC_PHASE = 0.52;

const C = {
  grass: '#8DBF67',
  grassDark: '#78AA54',
  path: '#E9D3A3',
  ink: '#2B2D42',
  coin: '#FFC857',
  frosting: '#FF6B8B',
  cream: '#FDF6E7',
  dartBlue: '#3F6E9A',
  mortarSlate: '#5C677D',
  frostCyan: '#4CC9F0',
  teslaPurple: '#7209B7',
  orange: '#FF6B35',
};

export class TutorialPreview {
  private rafId = 0;
  private activeTutorial: TutorialId = 'dart';
  private startTime = 0;
  private cssW = 220;
  private cssH = 110;

  constructor(private readonly canvas: HTMLCanvasElement) {}

  isRunning(): boolean {
    return this.rafId !== 0;
  }

  start(tutorialId: TutorialId, reducedMotion: boolean): void {
    this.stop();
    this.activeTutorial = tutorialId;
    this.resizeCanvas();

    if (reducedMotion) {
      this.drawFrame(STATIC_PHASE);
      return;
    }

    this.startTime = performance.now();
    const tick = (now: number) => {
      const phase = ((now - this.startTime) % LOOP_MS) / LOOP_MS;
      this.drawFrame(phase);
      this.rafId = requestAnimationFrame(tick);
    };
    this.drawFrame(0);
    this.rafId = requestAnimationFrame(tick);
  }

  stop(): void {
    if (this.rafId !== 0) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  private resizeCanvas(): void {
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(120, Math.round(rect.width || this.canvas.clientWidth || 220));
    const h = Math.max(64, Math.round(rect.height || this.canvas.clientHeight || 110));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.cssW = w;
    this.cssH = h;
    const bw = Math.round(w * dpr);
    const bh = Math.round(h * dpr);
    if (this.canvas.width !== bw || this.canvas.height !== bh) {
      this.canvas.width = bw;
      this.canvas.height = bh;
    }
  }

  private drawFrame(phase: number): void {
    const ctx = this.canvas.getContext('2d');
    if (!ctx) return;

    this.resizeCanvas();
    const dpr = this.canvas.width / Math.max(1, this.cssW);
    const w = this.cssW;
    const h = this.cssH;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Grass base + subtle grid lines
    ctx.fillStyle = C.grass;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = C.grassDark;
    ctx.lineWidth = 1;
    const cell = Math.max(20, Math.round(h / 4));
    for (let x = cell; x < w; x += cell) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = cell; y < h; y += cell) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    switch (this.activeTutorial) {
      case 'intro':
        this.drawIntro(ctx, w, h, phase);
        break;
      case 'dart':
        this.drawDart(ctx, w, h, phase);
        break;
      case 'mortar':
        this.drawMortar(ctx, w, h, phase);
        break;
      case 'frost':
        this.drawFrost(ctx, w, h, phase);
        break;
      case 'tesla':
        this.drawTesla(ctx, w, h, phase);
        break;
    }

    ctx.restore();
  }

  private drawIntro(ctx: CanvasRenderingContext2D, w: number, h: number, phase: number): void {
    // Winding path from left spawn to cake on the right
    const pw = Math.max(15, h * 0.2);
    const cakeX = w * 0.85;
    const cakeY = h * 0.68;

    ctx.lineWidth = pw;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = C.path;
    ctx.beginPath();
    ctx.moveTo(w * 0.06, h * 0.34);
    ctx.lineTo(w * 0.48, h * 0.34);
    ctx.lineTo(w * 0.48, cakeY);
    ctx.lineTo(cakeX, cakeY);
    ctx.stroke();

    // Pulsing gold grass build tile
    const tx = w * 0.27;
    const ty = h * 0.64;
    const pulse = 0.5 + 0.5 * Math.sin(phase * Math.PI * 6);
    ctx.fillStyle = 'rgba(255, 200, 87, 0.28)';
    ctx.strokeStyle = C.coin;
    ctx.lineWidth = 1.6 + pulse * 0.9;
    ctx.fillRect(tx - 12, ty - 12, 24, 24);
    ctx.strokeRect(tx - 12, ty - 12, 24, 24);

    // Approaching wind-up mouse along the path
    const mx = phase < 0.55 ? w * (0.1 + 0.34 * (phase / 0.55)) : w * 0.44;
    const my = h * 0.34;
    this.drawMouse(ctx, mx, my, phase * 8);

    // Tower drops onto tile after phase > 0.25 and fires darts at mouse
    if (phase >= 0.25) {
      const aim = Math.atan2(my - ty, mx - tx);
      this.drawTurretBase(ctx, tx, ty, C.dartBlue, aim);
      const shotT = ((phase - 0.25) * 4) % 1;
      ctx.fillStyle = C.ink;
      ctx.beginPath();
      ctx.arc(tx + (mx - tx) * shotT, ty + (my - ty) * shotT, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Frosting birthday cake at end of path
    ctx.fillStyle = C.frosting;
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(cakeX, cakeY, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = C.cream;
    ctx.beginPath();
    ctx.arc(cakeX, cakeY, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = C.coin;
    ctx.fillRect(cakeX - 1.5, cakeY - 12, 3, 7);
  }

  private drawDart(ctx: CanvasRenderingContext2D, w: number, h: number, phase: number): void {
    // Horizontal lower path
    const pathY = h * 0.68;
    this.drawStraightPath(ctx, 0, pathY, w, Math.max(18, h * 0.22));

    // Tower on grass pocket
    const tx = w * 0.3;
    const ty = h * 0.44;
    const mx = w * (0.14 + 0.72 * phase);
    const px = w * (0.12 + 0.78 * ((phase + 0.35) % 1));
    const py = h * 0.2;

    // Alternating rapid pellets toward mouse (phase < 0.5) & plane (phase >= 0.5)
    const shootAir = Math.floor(phase * 6) % 2 === 1;
    const targetX = shootAir ? px : mx;
    const targetY = shootAir ? py : pathY;
    const aim = Math.atan2(targetY - ty, targetX - tx);

    this.drawTurretBase(ctx, tx, ty, C.dartBlue, aim);

    const shotT = (phase * 6) % 1;
    const sx = tx + (targetX - tx) * shotT;
    const sy = ty + (targetY - ty) * shotT;
    ctx.fillStyle = C.ink;
    ctx.beginPath();
    ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Ground mouse & overhead paper plane
    this.drawMouse(ctx, mx, pathY, phase * 6);
    this.drawPlane(ctx, px, py);
  }

  private drawMortar(ctx: CanvasRenderingContext2D, w: number, h: number, phase: number): void {
    const pathY = h * 0.72;
    this.drawStraightPath(ctx, 0, pathY, w, Math.max(18, h * 0.22));

    const tx = w * 0.22;
    const ty = h * 0.42;
    this.drawTurretBase(ctx, tx, ty, C.mortarSlate, -0.2);

    // Cluster of 3 marbles moving right
    const clusterX = w * (0.48 + 0.22 * phase);
    this.drawMarble(ctx, clusterX - 11, pathY - 3, '#4CC9F0');
    this.drawMarble(ctx, clusterX, pathY + 3, '#FFC857');
    this.drawMarble(ctx, clusterX + 11, pathY - 2, '#FF6B8B');

    // Arcing mortar shell + explosion burst
    const impactX = clusterX;
    const impactY = pathY;
    if (phase < 0.68) {
      const t = phase / 0.68;
      const sx = tx + (impactX - tx) * t;
      const sy = ty + (impactY - ty) * t - 4 * (h * 0.34) * t * (1 - t);
      ctx.strokeStyle = 'rgba(43, 45, 66, 0.35)';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.quadraticCurveTo((tx + impactX) * 0.5, ty - h * 0.45, impactX, impactY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = C.ink;
      ctx.beginPath();
      ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const bt = (phase - 0.68) / 0.32;
      ctx.strokeStyle = C.orange;
      ctx.lineWidth = 2.5;
      ctx.fillStyle = 'rgba(255, 107, 53, 0.28)';
      ctx.beginPath();
      ctx.arc(impactX, impactY, 8 + bt * 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Paper plane flying safely overhead (ground-only hint)
    const px = w * ((0.15 + phase * 0.78) % 1);
    const py = h * 0.18;
    this.drawPlane(ctx, px, py);
    ctx.fillStyle = C.ink;
    ctx.font = '700 9px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('AIR SAFE', Math.min(w - 26, Math.max(26, px)), py + 14);
  }

  private drawFrost(ctx: CanvasRenderingContext2D, w: number, h: number, phase: number): void {
    const pathY = h * 0.68;
    this.drawStraightPath(ctx, 0, pathY, w, Math.max(18, h * 0.22));

    const fx = w * 0.32;
    const fy = h * 0.34;
    const dx = w * 0.66;
    const dy = h * 0.34;

    // Chilled mouse moves noticeably slower in second half
    const chillFactor = phase > 0.25 ? 0.45 : 1;
    const mx = w * (0.16 + 0.56 * (phase * chillFactor + (phase > 0.25 ? 0.14 : 0)));

    // Frost beam
    ctx.strokeStyle = C.frostCyan;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(mx, pathY);
    ctx.stroke();

    // Neighbor Dart firing extra hits onto the slowed mouse
    const aim = Math.atan2(pathY - dy, mx - dx);
    const shotT = (phase * 5) % 1;
    ctx.fillStyle = C.ink;
    ctx.beginPath();
    ctx.arc(dx + (mx - dx) * shotT, dy + (pathY - dy) * shotT, 3, 0, Math.PI * 2);
    ctx.fill();

    // Frost tower crystal + Dart helper
    this.drawTurretBase(ctx, fx, fy, C.frostCyan, 0);
    ctx.fillStyle = C.cream;
    ctx.beginPath();
    ctx.arc(fx, fy, 5, 0, Math.PI * 2);
    ctx.fill();
    this.drawTurretBase(ctx, dx, dy, C.dartBlue, aim);

    // Mouse with cyan chill aura
    ctx.fillStyle = 'rgba(76, 201, 240, 0.35)';
    ctx.beginPath();
    ctx.arc(mx, pathY, 13, 0, Math.PI * 2);
    ctx.fill();
    this.drawMouse(ctx, mx, pathY, phase * 3);
  }

  private drawTesla(ctx: CanvasRenderingContext2D, w: number, h: number, phase: number): void {
    // U-bend path around Tesla tower inside pocket
    const pw = Math.max(16, h * 0.2);
    ctx.fillStyle = C.path;
    ctx.strokeStyle = 'rgba(43,45,66,0.22)';
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.moveTo(w * 0.14, h * 0.85);
    ctx.lineTo(w * 0.14, h * 0.24);
    ctx.lineTo(w * 0.84, h * 0.24);
    ctx.lineTo(w * 0.84, h * 0.85);
    ctx.lineWidth = pw;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = C.path;
    ctx.stroke();

    // Tesla inside tight bend
    const tx = w * 0.5;
    const ty = h * 0.62;
    this.drawTurretBase(ctx, tx, ty, C.teslaPurple, 0);
    ctx.fillStyle = '#90E0EF';
    ctx.beginPath();
    ctx.arc(tx, ty, 5.5, 0, Math.PI * 2);
    ctx.fill();

    // 4 marbles along the bend
    const pts = [
      { x: w * 0.22, y: h * 0.24 },
      { x: w * 0.42, y: h * 0.24 },
      { x: w * 0.62, y: h * 0.24 },
      { x: w * 0.82, y: h * 0.36 },
    ];
    const shift = Math.sin(phase * Math.PI * 2) * 5;
    for (let i = 0; i < pts.length; i += 1) {
      pts[i].x += shift * 0.5;
      this.drawMarble(ctx, pts[i].x, pts[i].y, i % 2 === 0 ? '#4CC9F0' : '#FFC857');
    }

    // Pulsing chain lightning arc across all 4 marbles
    if (Math.floor(phase * 4) % 2 === 0 || true) {
      ctx.strokeStyle = C.frostCyan;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      let prevX = tx;
      let prevY = ty;
      for (const pt of pts) {
        const midX = (prevX + pt.x) * 0.5 + Math.sin(phase * 30 + pt.x) * 4;
        const midY = (prevY + pt.y) * 0.5 - 4;
        ctx.lineTo(midX, midY);
        ctx.lineTo(pt.x, pt.y);
        prevX = pt.x;
        prevY = pt.y;
      }
      ctx.stroke();
    }
  }

  private drawStraightPath(
    ctx: CanvasRenderingContext2D,
    x: number,
    cy: number,
    w: number,
    bandH: number,
  ): void {
    ctx.fillStyle = C.path;
    ctx.fillRect(x, cy - bandH * 0.5, w, bandH);
    ctx.strokeStyle = 'rgba(43,45,66,0.22)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, cy - bandH * 0.5);
    ctx.lineTo(x + w, cy - bandH * 0.5);
    ctx.moveTo(x, cy + bandH * 0.5);
    ctx.lineTo(x + w, cy + bandH * 0.5);
    ctx.stroke();
  }

  private drawTurretBase(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    color: string,
    aimRad: number,
  ): void {
    ctx.fillStyle = color;
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (aimRad !== 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(aimRad);
      ctx.fillStyle = C.ink;
      ctx.fillRect(0, -2.5, 13, 5);
      ctx.restore();
    }
  }

  private drawMouse(ctx: CanvasRenderingContext2D, x: number, y: number, wobble: number): void {
    ctx.save();
    ctx.translate(x, y + Math.sin(wobble) * 1.2);
    // Gold wind-up key
    ctx.strokeStyle = C.coin;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-2, -10, 3, 0, Math.PI * 2);
    ctx.stroke();
    // Body
    ctx.fillStyle = '#8D99AE';
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, 9, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Ear
    ctx.fillStyle = C.cream;
    ctx.beginPath();
    ctx.arc(3, -5, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  private drawMarble(ctx: CanvasRenderingContext2D, x: number, y: number, color: string): void {
    ctx.fillStyle = color;
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x, y, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = C.cream;
    ctx.beginPath();
    ctx.arc(x - 1.5, y - 1.5, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  private drawPlane(ctx: CanvasRenderingContext2D, x: number, y: number): void {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = C.cream;
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(11, 0);
    ctx.lineTo(-9, -7);
    ctx.lineTo(-5, 0);
    ctx.lineTo(-9, 7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = C.frosting;
    ctx.beginPath();
    ctx.moveTo(11, 0);
    ctx.lineTo(4, -2.5);
    ctx.lineTo(4, 2.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}
