// The camera's "film": glow around bright lights, motion blur, a touch of grain. Desktop only.
import * as THREE from 'three';
const VS = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const mat = (fs, u, tm = false) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false, toneMapped: tm });
export class Post {
  constructor(R, blur) {
    this.R = R; this.blur = blur; const HF = THREE.HalfFloatType; this.rt = new THREE.WebGLRenderTarget(4, 4, { type: HF, samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
    this.lv = [0, 1, 2, 3, 4].map(() => new THREE.WebGLRenderTarget(4, 4, { type: HF, depthBuffer: false })); this.up = [0, 1, 2, 3].map(() => new THREE.WebGLRenderTarget(4, 4, { type: HF, depthBuffer: false }));
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.q.frustumCulled = false; this.s = new THREE.Scene(); this.s.add(this.q); const V = v => ({ value: v });
    this.mDown = mat('uniform sampler2D t;uniform vec2 p;uniform float k;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+vec2(p.x,-p.y)).rgb+texture2D(t,v+vec2(-p.x,p.y)).rgb;c/=8.;if(k>0.){float l=max(c.r,max(c.g,c.b));c*=clamp((l-k)/max(l,.001),0.,1.);c=min(c,vec3(14.));}gl_FragColor=vec4(c,1.);}', { t: V(null), p: V(new THREE.Vector2()), k: V(0) });
    this.mUp = mat('uniform sampler2D t,o;uniform vec2 p;varying vec2 v;void main(){vec3 c=texture2D(t,v+vec2(p.x*2.,0.)).rgb+texture2D(t,v-vec2(p.x*2.,0.)).rgb+texture2D(t,v+vec2(0.,p.y*2.)).rgb+texture2D(t,v-vec2(0.,p.y*2.)).rgb+2.*(texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+vec2(p.x,-p.y)).rgb+texture2D(t,v+vec2(-p.x,p.y)).rgb);gl_FragColor=vec4(c/12.*.85+texture2D(o,v).rgb,1.);}', { t: V(null), o: V(null), p: V(new THREE.Vector2()) });
    // Each pixel is traced back to where it was on screen a moment ago. Pixels on a car also move with that car, so the one you follow stays sharp.
    this.mOut = mat(`uniform sampler2D t,b,d;uniform mat4 inv,prev;uniform vec4 cars[6];uniform vec3 mv[6];uniform float amt,glow,seed,vig,grain;varying vec2 v;
      float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233))+seed)*43758.5453);}
      void main(){vec3 c=texture2D(t,v).rgb;
        if(amt>0.){float z=texture2D(d,v).r;vec4 w=inv*vec4(vec3(v,z)*2.-1.,1.);w/=w.w;vec3 o=w.xyz;for(int i=0;i<6;i++){vec3 q=w.xyz-cars[i].xyz;if(dot(q.xz,q.xz)<cars[i].w&&q.y>.04&&q.y<1.6){o-=mv[i];break;}}
          vec4 p=prev*vec4(o,1.);vec2 m=(v-(p.xy/p.w*.5+.5))*amt;if(p.w<=0.)m=vec2(0.);float l=length(m);m*=min(1.,.045/max(l,1e-5));if(l>.0012){float j=h(v)-.5;for(int i=1;i<9;i++)c+=texture2D(t,v+m*((float(i)+j)/8.-.5)).rgb;c/=9.;}}
        c+=texture2D(b,v).rgb*glow;vec2 e=v-.5;c*=1.-vig*dot(e,e);c*=1.+(h(v+.37)-.5)*grain;gl_FragColor=vec4(max(c,0.),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`, { t: V(null), b: V(null), d: V(null), inv: V(new THREE.Matrix4()), prev: V(new THREE.Matrix4()), cars: V([0, 1, 2, 3, 4, 5].map(() => new THREE.Vector4(0, -999, 0, 0))), mv: V([0, 1, 2, 3, 4, 5].map(() => new THREE.Vector3())), amt: V(0), glow: V(.3), seed: V(0), vig: V(.5), grain: V(.05) }, true);
    this.vp = new THREE.Matrix4(); this.sz = new THREE.Vector2(); this.last = new THREE.Vector3(1e9, 0, 0);
  }
  size() { this.R.getDrawingBufferSize(this.sz); const { x, y } = this.sz; if (x === this.w && y === this.h) return; this.w = x; this.h = y; this.rt.setSize(x, y); this.lv.forEach((l, i) => l.setSize(Math.max(2, x >> i + 1), Math.max(2, y >> i + 1))); this.up.forEach((l, i) => l.setSize(Math.max(2, x >> i + 1), Math.max(2, y >> i + 1))); }
  pass(m, to) { this.q.material = m; this.R.setRenderTarget(to); this.R.render(this.s, this.cam); }
  render(scene, cam, dt, look, cars) {
    this.size(); const R = this.R; R.setRenderTarget(this.rt); R.render(scene, cam); let src = this.rt.texture, w = this.w, h = this.h; const D = this.mDown.uniforms, U = this.mUp.uniforms, O = this.mOut.uniforms, was = R.shadowMap.autoUpdate; R.shadowMap.autoUpdate = false;
    this.lv.forEach((l, i) => { D.t.value = src; D.p.value.set(1 / w, 1 / h); D.k.value = i ? 0 : look.over; this.pass(this.mDown, l); src = l.texture; w = l.width; h = l.height; });
    for (let i = 3; i >= 0; i--) { U.t.value = src; U.o.value = this.lv[i].texture; const a = i === 3 ? this.lv[4] : this.up[i + 1]; U.p.value.set(.5 / a.width, .5 / a.height); this.pass(this.mUp, this.up[i]); src = this.up[i].texture; }
    const vp = this.next ||= new THREE.Matrix4(); vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); const cut = this.last.distanceToSquared(cam.position) > 64; this.last.copy(cam.position);
    O.t.value = this.rt.texture; O.b.value = src; O.d.value = this.rt.depthTexture; O.glow.value = look.glow; O.vig.value = look.vig; O.grain.value = look.grain; O.seed.value = performance.now() % 1000 / 100; O.inv.value.copy(vp).invert(); O.prev.value.copy(this.vp); O.amt.value = this.blur && !cut && dt > 0 ? Math.min(2.2, look.blur * .0167 / dt) : 0;
    const near = cars.map(c => [(c.x - cam.position.x) ** 2 + (c.z - cam.position.z) ** 2, c]).sort((a, b) => a[0] - b[0]); for (let i = 0; i < 6; i++) { const c = near[i]?.[1]; if (c) { O.cars.value[i].set(c.x, c.y, c.z, 8.5); O.mv.value[i].set(c.vx * dt, 0, c.vz * dt); } else O.cars.value[i].set(0, -999, 0, 0); }
    this.vp.copy(vp); this.pass(this.mOut, null); R.shadowMap.autoUpdate = was;
  }
  dispose() { this.rt.depthTexture.dispose(); this.rt.dispose(); for (const l of [...this.lv, ...this.up]) l.dispose(); for (const m of [this.mDown, this.mUp, this.mOut]) m.dispose(); this.q.geometry.dispose(); }
}
