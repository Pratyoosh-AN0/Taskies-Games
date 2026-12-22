import * as THREE from 'three';
import { ART } from './artDirection';

/** Gradient sky with a sun glow and soft drifting clouds. Follows the camera; one draw call. */
export class SkyDome {
  readonly mesh: THREE.Mesh;
  private readonly time = { value: 0 };

  constructor(isMobile: boolean) {
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      defines: { OCTAVES: isMobile ? 3 : 5 },
      uniforms: {
        uTime: this.time,
        uTop: { value: new THREE.Color(ART.skyTopHex) },
        uMid: { value: new THREE.Color(ART.skyMidHex) },
        uLow: { value: new THREE.Color(ART.horizonHex) },
        uSun: { value: new THREE.Vector3(...ART.sunDir).normalize() },
      },
      vertexShader: `varying vec3 vDir;
        void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,
      fragmentShader: `uniform float uTime; uniform vec3 uTop, uMid, uLow, uSun; varying vec3 vDir;
        float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < OCTAVES; i++){ s += a*n(p); p = p*2.03 + 7.1; a *= 0.5; } return s; }
        void main(){
          vec3 d = normalize(vDir); float y = max(d.y, 0.0);
          vec3 c = mix(uLow, uMid, smoothstep(0.0, 0.26, y)); c = mix(c, uTop, smoothstep(0.18, 0.85, y));
          float s = max(dot(d, uSun), 0.0);
          vec2 q = d.xz / (y + 0.22) * 1.15 + uTime * 0.006;
          if (y > 0.04) {
            float f = fbm(q);
            float cl = smoothstep(0.50, 0.78, f) * smoothstep(0.04, 0.28, y);
            if (cl > 0.001) {
              float lit = smoothstep(0.45, 0.85, n(q * 1.7 + uSun.xz * 0.3) * 0.6 + f * 0.4);
              vec3 cc = mix(vec3(0.86, 0.82, 0.90), vec3(1.25, 1.12, 0.98), lit * 0.5 + 0.5);
              c = mix(c, cc, cl * 0.85);
            }
          }
          c += vec3(1.0, 0.70, 0.36) * (pow(s, 7.0) * 0.30 + pow(s, 240.0) * 3.0);
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(100, 24, 16), mat);
    this.mesh.frustumCulled = false;
    // Drawn after the opaque scene: depth is 1.0 at the far plane, so pixels already covered
    // by buildings/ground fail the depth test and never run the cloud shader.
    this.mesh.renderOrder = 1000;
  }

  update(camera: THREE.Camera, dt: number): void {
    this.time.value += dt;
    this.mesh.position.copy(camera.position);
  }
}
