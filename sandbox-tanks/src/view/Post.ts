import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

/** Punchy cartoon colour: a little more saturation and contrast, warm highlights, and a soft vignette. */
const GradeShader = {
  uniforms: { tDiffuse: { value: null }, uAspect: { value: 1 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uAspect; varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
      c.rgb = mix(vec3(l), c.rgb, 1.18);
      c.rgb = (c.rgb - 0.5) * 1.06 + 0.5;
      c.rgb += vec3(0.025, 0.012, -0.01) * smoothstep(0.55, 1.0, l);
      vec2 d = (vUv - 0.5) * vec2(uAspect, 1.0);
      c.rgb *= mix(1.0, 0.78, smoothstep(0.45, 1.05, length(d)));
      gl_FragColor = vec4(clamp(c.rgb, 0.0, 1.0), c.a);
    }`,
};

/**
 * Renders through glow and colour grading. Bloom picks up only very bright things: fire, flashes,
 * sparks, glowing orbs. On a slow device it switches itself off and the game draws directly.
 */
export class Post {
  private readonly composer: EffectComposer;
  private readonly bloom: UnrealBloomPass;
  private readonly grade: ShaderPass;
  private on = true;
  /** Tests can keep the effects on even when the frame rate is low. */
  force = new URLSearchParams(location.search).has('post');
  private slow = 0;

  constructor(private readonly renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera) {
    const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
    this.composer = new EffectComposer(renderer, target);
    this.composer.addPass(new RenderPass(scene, camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.45, 0.4, 0.93);
    this.composer.addPass(this.bloom);
    this.grade = new ShaderPass(GradeShader);
    this.composer.addPass(this.grade);
    this.composer.addPass(new OutputPass());
  }

  setSize(w: number, h: number, dpr: number): void {
    this.composer.setPixelRatio(dpr);
    this.composer.setSize(w, h);
    // Bloom at half resolution is plenty, and much cheaper on phones
    this.bloom.resolution.set(Math.max(1, w / 2), Math.max(1, h / 2));
    this.grade.uniforms.uAspect.value = w / Math.max(1, h);
  }

  render(scene: THREE.Scene, camera: THREE.Camera, fps: number, dt: number): void {
    if (this.on && !this.force && fps > 0 && fps < 34) { this.slow += dt; if (this.slow > 4) this.on = false; } else this.slow = Math.max(0, this.slow - dt);
    if (this.on) this.composer.render(dt);
    else this.renderer.render(scene, camera);
  }
}
