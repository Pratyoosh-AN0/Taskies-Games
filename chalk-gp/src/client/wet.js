// A soaked track at night: mirror-like road, falling rain, and spray thrown up by every car.
import * as THREE from 'three';
const HASH = 'float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1.,0.)),f.x),mix(hh(i+vec2(0.,1.)),hh(i+vec2(1.,1.)),f.x),f.y);}';
export class Wet {
  constructor(scene, tier, mirror) {
    this.scene = scene; this.uT = { value: 0 }; this.mirror = mirror; this.sky = { value: new THREE.Color('#4a545f') };
    if (mirror) { this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType }); this.vc = new THREE.PerspectiveCamera(); this.vc.layers.set(1); }
    this.uR = { value: this.rt?.texture || null }; this.uM = { value: new THREE.Matrix4() }; this.uH = { value: 0 };
    /* rain: streaks that live in a box around the camera and wrap round as it moves */
    const n = tier === 'high' ? 2600 : tier === 'mid' ? 1300 : 450, p = new Float32Array(n * 6), e = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const a = [Math.random(), Math.random(), Math.random()]; p.set(a, i * 6); p.set(a, i * 6 + 3); e[i * 2 + 1] = 1; } const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(p, 3)); rg.setAttribute('e', new THREE.BufferAttribute(e, 1));
    this.uC = { value: new THREE.Vector3() }; this.uV = { value: new THREE.Vector3() };
    this.rain = new THREE.LineSegments(rg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: this.uT, c: this.uC, w: this.uV }, vertexShader: 'attribute float e;uniform float t;uniform vec3 c,w;varying float a;void main(){vec3 b=vec3(34.,18.,34.),f=vec3(2.4,-19.-fract(position.x*91.)*7.,1.2),q=mod(position*b+f*t-c,b)+c-b*.5;vec3 r=(f-w)*.022;float l=length(r);r*=min(1.,1.5/l);q+=r*e;vec4 m=viewMatrix*vec4(q,1.);a=(1.-e*.8)*smoothstep(.6,3.,-m.z)*(1.-smoothstep(10.,17.,-m.z));gl_Position=projectionMatrix*m;}', fragmentShader: 'varying float a;void main(){gl_FragColor=vec4(vec3(.62,.7,.8)*a*.30,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })); this.rain.frustumCulled = false; this.rain.renderOrder = 12; scene.add(this.rain);
    /* spray: soft puffs that fly, grow and thin out. Only new ones are uploaded. */
    const N = this.N = tier === 'high' ? 2200 : tier === 'mid' ? 700 : 200, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = N; this.k = 0; this.rate = { high: 1, mid: .5, low: .2 }[tier];
    const A = (k, s) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(N * s), s).setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); return a; }; this.aP = A('o', 4); this.aV = A('v', 4); this.aC = A('q', 4); for (let i = 0; i < N; i++) this.aP.array[i * 4 + 3] = -99;
    this.spray = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: this.uT }, vertexShader: 'attribute vec4 o,v,q;uniform float t;varying vec2 u;varying vec4 c;void main(){float a=t-o.w,L=v.w,k=a/L;if(k>1.||k<0.){gl_Position=vec4(2.,2.,2.,1.);return;}float d=1.5;vec3 p=o.xyz+v.xyz*(1.-exp(-a*d))/d;p.y+=.25*a-.35*a*a*.3;p.y=max(p.y,.25);float s=mix(.35,q.w,sqrt(k)),r=q.x*6.28+a*(q.x-.5)*2.;u=position.xy;vec2 e=vec2(u.x*cos(r)-u.y*sin(r),u.x*sin(r)+u.y*cos(r))*s;vec4 m=viewMatrix*vec4(p,1.);m.xy+=e;c=vec4(mix(vec3(.60,.65,.71),vec3(1.5,.22,.2),q.y*exp(-a*7.)),q.z*(1.-k)*smoothstep(0.,.08,k)*smoothstep(1.2,6.,-m.z));gl_Position=projectionMatrix*m;}', fragmentShader: HASH + 'varying vec2 u;varying vec4 c;void main(){float d=dot(u,u);float a=c.a*exp(-d*3.4)*(1.-smoothstep(.7,1.,d))*(.25+1.2*nn(u*2.2+c.a*60.));if(a<.004)discard;gl_FragColor=vec4(c.rgb*.62,a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })); this.spray.frustumCulled = false; this.spray.renderOrder = 9; this.spray.layers.enable(1); scene.add(this.spray);
    this.L = new THREE.Vector3(); this.T = new THREE.Vector3(); this.B = new THREE.Matrix4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1);
  }
  // Turns a road material into wet asphalt. With a mirror it shows the scene upside down, smeared the way rough wet ground does.
  soak(m, amount = 1) {
    const u = { mR: this.uR, mM: this.uM, mH: this.uH, mS: this.sky, wT: this.uT, wA: { value: amount } }, mir = this.mirror ? 1 : 0; const was = m.onBeforeCompile, key = m.customProgramCacheKey?.() || ''; m.onBeforeCompile = s => { was?.call(m, s);
      Object.assign(s.uniforms, u); s.vertexShader = 'varying vec3 wP;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nwP=(modelMatrix*vec4(transformed,1.)).xyz;');
      s.fragmentShader = `varying vec3 wP;uniform sampler2D mR;uniform mat4 mM;uniform float mH,wT,wA;uniform vec3 mS;${HASH}\n` + s.fragmentShader.replace('#include <opaque_fragment>', `{
        vec3 V=normalize(cameraPosition-wP);float dist=length(cameraPosition-wP),pud=smoothstep(.42,.72,nn(wP.xz*.16)*.65+nn(wP.xz*.55)*.35),fr=.06+.94*pow(1.-clamp(V.y,0.,1.),3.6);
        vec2 rip=(vec2(nn(wP.xz*7.+wT*3.),nn(wP.zx*7.-wT*2.6))-.5);vec3 R=mS*(.35+.5*pow(1.-clamp(V.y,0.,1.),3.));
        #if ${mir}
          vec4 q=mM*vec4(wP,1.);vec2 uv=q.xy/q.w;float rough=mix(1.,.28,pud),j=hh(gl_FragCoord.xy*.37+wT)-.5;vec3 a=vec3(0.);float ws=0.;
          for(int i=0;i<7;i++){float f=(float(i)-3.+j)/3.;float w=exp(-f*f*1.4);vec2 o=vec2(f*f*sign(f)*.006,f*.085)*rough+rip*vec2(.012,.03)*mix(.5,1.,pud);a+=min(texture2D(mR,clamp(uv+o,.002,.998)).rgb,vec3(9.))*w;ws+=w;}
          a/=ws;R=mix(R,a,1.-smoothstep(1.2,3.5,abs(wP.y-mH)));
        #endif
        outgoingLight=outgoingLight*mix(.62,.42,pud)+R*fr*mix(.55,1.25,pud)*wA;}
        #include <opaque_fragment>`);
    }; m.customProgramCacheKey = () => 'wet' + mir + key; m.needsUpdate = true; return m;
  }
  // Renders the upside-down view before the real one.
  reflect(R, cam, y) {
    if (!this.mirror) return; R.getDrawingBufferSize(this.sz ||= new THREE.Vector2()); const w = Math.max(64, this.sz.x >> 1), h = Math.max(64, this.sz.y >> 1); if (this.rt.width !== w || this.rt.height !== h) this.rt.setSize(w, h);
    const v = this.vc; cam.updateMatrixWorld(); this.uH.value = y; v.position.copy(cam.position); v.position.y = 2 * y - cam.position.y; cam.getWorldDirection(this.L); this.T.set(v.position.x + this.L.x, v.position.y - this.L.y, v.position.z + this.L.z); v.up.set(0, 1, 0).applyQuaternion(cam.quaternion); v.up.y *= -1; v.lookAt(this.T); v.projectionMatrix.copy(cam.projectionMatrix); v.projectionMatrixInverse.copy(cam.projectionMatrixInverse); v.updateMatrixWorld(); this.uM.value.copy(this.B).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse);
    const a = R.shadowMap.autoUpdate; R.shadowMap.autoUpdate = false; this.rain.visible = false; R.setRenderTarget(this.rt); R.render(this.scene, v); R.setRenderTarget(null); this.rain.visible = true; R.shadowMap.autoUpdate = a;
  }
  // c: a car. own: true when the camera sits behind it, so it does not blind you.
  throw(c, dt, cam, own) {
    const u = Math.abs(c.speed); if (u < 7) return; const dx = cam.position.x - c.x, dz = cam.position.z - c.z; if (dx * dx + dz * dz > 200 * 200) return; const w = Math.min(1, u / 70); c.sp = (c.sp || 0) + dt * (35 + 150 * w) * this.rate * (own ? .3 : 1); const s = Math.sin(c.yaw), k = Math.cos(c.yaw);
    while (c.sp > 1) { c.sp--; const i = this.k = (this.k + 1) % this.N, r = Math.random(), mid = r > .62, side = r > .31 ? 1 : -1, lat = mid ? (Math.random() - .5) * .9 : side * (.78 + Math.random() * .2), b = mid ? 2.3 : 1.6 + Math.random() * .4, up = own ? .5 : 1.6 + Math.random() * 3.4 * w, out = (Math.random() - .5) * 3 + (mid ? 0 : side * 1.7), keep = .5 + Math.random() * .22, back = Math.random() * dt;
      this.aP.setXYZW(i, c.x - s * b - k * lat - c.vx * back, c.y + (mid ? .5 : .25), c.z - k * b + s * lat - c.vz * back, this.uT.value); this.aV.setXYZW(i, c.vx * keep - k * out, up, c.vz * keep + s * out, own ? .5 : .9 + Math.random() * 1.1); this.aC.setXYZW(i, Math.random(), mid ? .8 : .12, (own ? .07 : .24) * (.4 + .6 * w), own ? 1 : 2.2 + Math.random() * 2.8 * w);
      for (const a of [this.aP, this.aV, this.aC]) { a.addUpdateRange(i * a.itemSize, a.itemSize); a.needsUpdate = true; } }
  }
  tick(t, dt, cam) { this.uT.value = t % 1000; if (dt > 0) { this.uV.value.copy(cam.position).sub(this.uC.value).divideScalar(dt); if (this.uV.value.length() > 110) this.uV.value.setLength(0); } this.uC.value.copy(cam.position); }
  dispose() { this.rt?.dispose(); }
}
