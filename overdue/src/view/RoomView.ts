import * as THREE from 'three';
import { Parts } from './MountainView.ts';

/** The room at 2 a.m.: wall, window with the city, corkboard, string lights. Nothing here is solid. */
export class RoomView {
  readonly group = new THREE.Group();
  private readonly time = { value: 0 };

  constructor() {
    const Z = -7;
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(130, 90), new THREE.ShaderMaterial({
      uniforms: { uTime: this.time },
      vertexShader: 'varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP,1.0); }',
      fragmentShader: `varying vec3 vP;
        float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
        void main(){
          float t = clamp(vP.y / 46.0, 0.0, 1.0);
          vec3 c = mix(vec3(0.205,0.125,0.105), vec3(0.055,0.085,0.165), smoothstep(0.0,0.5,t));
          c = mix(c, vec3(0.13,0.075,0.17), smoothstep(0.55,1.0,t));
          // pools of light: desk lamp, coffee corner, summit
          c += vec3(0.42,0.21,0.08) * exp(-dot(vP.xy-vec2(6.0,3.0), vP.xy-vec2(6.0,3.0)) / 110.0);
          c += vec3(0.30,0.14,0.05) * exp(-dot(vP.xy-vec2(4.0,31.0), vP.xy-vec2(4.0,31.0)) / 46.0);
          c += vec3(0.42,0.08,0.09) * exp(-dot(vP.xy-vec2(7.6,43.5), vP.xy-vec2(7.6,43.5)) / 40.0);
          float line = smoothstep(0.03, 0.0, abs(fract(vP.x / 3.4) - 0.5) * 3.4 - 0.0);
          c *= 1.0 - 0.18 * line;
          c += (h(gl_FragCoord.xy) - 0.5) / 160.0;
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`,
    }));
    wall.position.set(6, 28, Z);
    this.group.add(wall);

    // Window: night sky, moon and lit towers, drawn once into a canvas
    const cv = document.createElement('canvas');
    cv.width = 768; cv.height = 640;
    const g = cv.getContext('2d')!;
    const sky = g.createLinearGradient(0, 0, 0, 640);
    sky.addColorStop(0, '#0b1430'); sky.addColorStop(0.6, '#28376b'); sky.addColorStop(1, '#8a4f6d');
    g.fillStyle = sky; g.fillRect(0, 0, 768, 640);
    let seed = 11;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + rnd() * 0.7})`; g.fillRect(rnd() * 768, rnd() * 330, 2, 2); }
    const halo = g.createRadialGradient(560, 130, 30, 560, 130, 170);
    halo.addColorStop(0, 'rgba(255,240,210,0.55)'); halo.addColorStop(1, 'rgba(255,240,210,0)');
    g.fillStyle = halo; g.fillRect(380, 0, 388, 320);
    g.fillStyle = '#fff3d6'; g.beginPath(); g.arc(560, 130, 44, 0, 7); g.fill();
    for (let layer = 0; layer < 3; layer++) {
      for (let x = -20; x < 768; ) {
        const w = 44 + rnd() * 60, top = 300 + layer * 70 + rnd() * 130;
        g.fillStyle = ['#2a3263', '#1a2147', '#0d1229'][layer];
        g.fillRect(x, top, w, 640);
        for (let yy = top + 12; yy < 640; yy += 15) for (let xx = x + 7; xx < x + w - 9; xx += 13) {
          if (rnd() < 0.3) { g.fillStyle = rnd() < 0.75 ? 'rgba(255,206,120,0.85)' : 'rgba(150,215,255,0.75)'; g.fillRect(xx, yy, 6, 7); }
        }
        x += w + 5;
      }
    }
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.MeshBasicMaterial({ map: tex });
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(15, 12.5), mat);
    pane.position.set(12, 17, Z + 0.1);
    const pane2 = new THREE.Mesh(new THREE.PlaneGeometry(15, 12.5), mat);
    pane2.position.set(-3, 40, Z + 0.1);
    this.group.add(pane, pane2);

    const p = new Parts(), glow = new Parts();
    const block = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
    for (const [cx, cy] of [[12, 17], [-3, 40]]) {
      for (const x of [-7.6, 0, 7.6]) p.add(block(x ? 0.45 : 0.22, 13.3, 0.4), '#3c2c2a', cx + x, cy, Z + 0.3);
      for (const y of [-6.4, 0.6, 6.4]) p.add(block(15.6, y === 0.6 ? 0.22 : 0.45, 0.4), '#3c2c2a', cx, cy + y, Z + 0.3);
      p.add(block(16.6, 0.4, 1.4), '#4a3734', cx, cy - 6.7, Z + 0.7);
    }
    // Corkboard behind the start, with a week of papers
    p.add(block(9.5, 6.4, 0.25), '#8a5a38', -4.5, 6, Z + 0.2).add(block(10, 0.35, 0.4), '#4a3020', -4.5, 9.2, Z + 0.3).add(block(10, 0.35, 0.4), '#4a3020', -4.5, 2.8, Z + 0.3);
    for (let i = 0; i < 9; i++) p.add(block(1.5, 1.8 - (i % 3) * 0.35, 0.04), ['#f4ecd8', '#ffd95a', '#f59bb0', '#a9d8c4'][i % 4], -8 + (i % 5) * 1.75, 4.6 + Math.floor(i / 5) * 2.4, Z + 0.36, 0, 0, ((i * 37) % 7 - 3) * 0.05);
    // Far bookcase, upper right
    for (let row = 0; row < 3; row++) {
      p.add(block(11, 0.3, 1.6), '#3d2a24', 18, 28.5 + row * 4, Z + 0.8);
      for (let x = 12.8, k = row * 5; x < 23; k++) {
        const w = 0.45 + ((k * 7) % 5) * 0.12, h = 2.1 + ((k * 11) % 6) * 0.22;
        p.add(block(w - 0.05, h, 1.1), ['#7a3b3b', '#35566b', '#8f7a45', '#4b6b50', '#5d4a78', '#9b5b3f'][k % 6], x + w / 2, 28.65 + row * 4 + h / 2, Z + 0.8);
        x += w + (k % 7 === 6 ? 0.9 : 0);
      }
    }
    // String lights sagging across the climb
    for (const [ax, ay, bx, by] of [[-13, 27, 6, 26], [4, 36, 24, 37], [-12, 12, 4, 21]]) {
      for (let i = 0; i <= 16; i++) {
        const t = i / 16, x = ax + (bx - ax) * t, y = ay + (by - ay) * t - Math.sin(t * Math.PI) * 1.8;
        glow.add(new THREE.SphereGeometry(0.13, 10, 8), ['#ffcf7a', '#ffb0a0', '#a6e3ff'][i % 3], x, y, Z + 1.2);
        p.add(block((bx - ax) / 16 + 0.05, 0.035, 0.035), '#20242c', x + (bx - ax) / 32, y + 0.12, Z + 1.15, 0, 0, Math.atan2(by - ay - Math.cos(t * Math.PI) * 1.8 * Math.PI, bx - ax));
      }
    }
    const lit = new THREE.Mesh(p.bake(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }));
    this.group.add(lit, new THREE.Mesh(glow.bake(), new THREE.MeshBasicMaterial({ vertexColors: true })));
  }

  update(t: number): void { this.time.value = t; }
}
