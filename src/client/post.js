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
    // Corners and gaps catch less light: under the car, behind the wheels, where the barrier meets the grass.
    this.ao = [0, 1].map(() => new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }));
    this.mAO = mat(`uniform sampler2D d;uniform mat4 ip;uniform vec2 px;uniform vec3 pr;varying vec2 v;
      vec3 at(vec2 u){vec4 p=ip*vec4(vec3(u,texture2D(d,u).r)*2.-1.,1.);return p.xyz/p.w;}
      void main(){vec3 p=at(v);if(-p.z>90.){gl_FragColor=vec4(1.);return;}vec3 r=at(v+vec2(px.x,0.))-p,l=p-at(v-vec2(px.x,0.)),t=at(v+vec2(0.,px.y))-p,b=p-at(v-vec2(0.,px.y));vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
        float R=.75,a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,o=0.;vec2 k=vec2(pr.x,pr.y)*R/max(-p.z,.6)*.5;k=min(k,vec2(.16));
        for(int i=0;i<12;i++){float f=(float(i)+.5)/12.;vec2 u=v+vec2(cos(a),sin(a))*k*f;a+=2.39996;vec3 q=at(u)-p;float m=length(q);o+=max(0.,dot(q,n)/max(m,1e-3)-.12)*(1.-smoothstep(R*.4,R*1.6,m));}
        gl_FragColor=vec4(vec3(pow(clamp(1.-o/12.*2.3,0.,1.),1.35)),1.);}`, { d: V(null), ip: V(new THREE.Matrix4()), px: V(new THREE.Vector2()), pr: V(new THREE.Vector3()) });
    this.mSoft = mat('uniform sampler2D t,d;uniform vec2 px;uniform vec2 nf;varying vec2 v;float z(vec2 u){float q=texture2D(d,u).r;return nf.x*nf.y/(nf.y-q*(nf.y-nf.x));}void main(){float c=z(v),s=0.,w=0.;for(int x=-2;x<2;x++)for(int y=-2;y<2;y++){vec2 u=v+(vec2(float(x),float(y))+.5)*px;float k=1./(1.+abs(z(u)-c)*9./max(1.,c*.15));s+=texture2D(t,u).r*k;w+=k;}gl_FragColor=vec4(vec3(s/w),1.);}', { t: V(null), d: V(null), px: V(new THREE.Vector2()), nf: V(new THREE.Vector2()) });
    // Each pixel is traced back to where it was on screen a moment ago. Pixels on a car also move with that car, so the one you follow stays sharp.
    this.mOut = mat(`uniform sampler2D t,b,d;uniform mat4 inv,prev;uniform vec4 cars[6];uniform vec3 mv[6];uniform float amt,glow,seed,vig,grain,shade,sat;uniform sampler2D ao;varying vec2 v;
      float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233))+seed)*43758.5453);}
      void main(){vec3 c=texture2D(t,v).rgb;
        if(amt>0.){float z=texture2D(d,v).r;vec4 w=inv*vec4(vec3(v,z)*2.-1.,1.);w/=w.w;vec3 o=w.xyz;for(int i=0;i<6;i++){vec3 q=w.xyz-cars[i].xyz;if(dot(q.xz,q.xz)<cars[i].w&&q.y>.04&&q.y<1.6){o-=mv[i];break;}}
          vec4 p=prev*vec4(o,1.);vec2 m=(v-(p.xy/p.w*.5+.5))*amt;if(p.w<=0.)m=vec2(0.);float l=length(m);m*=min(1.,.045/max(l,1e-5));if(l>.0012){float j=h(v)-.5;for(int i=1;i<9;i++)c+=texture2D(t,v+m*((float(i)+j)/8.-.5)).rgb;c/=9.;}}
        if(shade>0.)c*=mix(1.,texture2D(ao,v).r,shade);c+=texture2D(b,v).rgb*glow;vec2 e=v-.5;c*=1.-vig*dot(e,e);c*=1.+(h(v+.37)-.5)*grain;gl_FragColor=vec4(max(c,0.),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        vec3 g=gl_FragColor.rgb;float y=dot(g,vec3(.299,.587,.114));g=mix(vec3(y),g,sat);g=mix(g,g*g*(3.-2.*g),.26);g+=mix(vec3(-.006,.002,.014),vec3(.022,.008,-.02),smoothstep(.12,.75,y));gl_FragColor.rgb=g;
      }`, { ao: V(null), shade: V(0), sat: V(1.08), t: V(null), b: V(null), d: V(null), inv: V(new THREE.Matrix4()), prev: V(new THREE.Matrix4()), cars: V([0, 1, 2, 3, 4, 5].map(() => new THREE.Vector4(0, -999, 0, 0))), mv: V([0, 1, 2, 3, 4, 5].map(() => new THREE.Vector3())), amt: V(0), glow: V(.3), seed: V(0), vig: V(.5), grain: V(.05) }, true);
    this.vp = new THREE.Matrix4(); this.sz = new THREE.Vector2(); this.last = new THREE.Vector3(1e9, 0, 0);
  }
  size() { this.R.getDrawingBufferSize(this.sz); const { x, y } = this.sz; if (x === this.w && y === this.h) return; this.w = x; this.h = y; this.rt.setSize(x, y); this.lv.forEach((l, i) => l.setSize(Math.max(2, x >> i + 1), Math.max(2, y >> i + 1))); for (const a of this.ao) a.setSize(Math.max(2, x >> 1), Math.max(2, y >> 1)); this.up.forEach((l, i) => l.setSize(Math.max(2, x >> i + 1), Math.max(2, y >> i + 1))); }
  pass(m, to) { this.q.material = m; this.R.setRenderTarget(to); this.R.render(this.s, this.cam); }
  render(scene, cam, dt, look, cars) {
    this.size(); const R = this.R; R.setRenderTarget(this.rt); R.render(scene, cam); let src = this.rt.texture, w = this.w, h = this.h; const D = this.mDown.uniforms, U = this.mUp.uniforms, O = this.mOut.uniforms, was = R.shadowMap.autoUpdate; R.shadowMap.autoUpdate = false;
    this.lv.forEach((l, i) => { D.t.value = src; D.p.value.set(1 / w, 1 / h); D.k.value = i ? 0 : look.over; this.pass(this.mDown, l); src = l.texture; w = l.width; h = l.height; });
    for (let i = 3; i >= 0; i--) { U.t.value = src; U.o.value = this.lv[i].texture; const a = i === 3 ? this.lv[4] : this.up[i + 1]; U.p.value.set(.5 / a.width, .5 / a.height); this.pass(this.mUp, this.up[i]); src = this.up[i].texture; }
    O.shade.value = 0; if (this.blur) { const A = this.mAO.uniforms, S = this.mSoft.uniforms, P = cam.projectionMatrix.elements; A.d.value = S.d.value = this.rt.depthTexture; A.ip.value.copy(cam.projectionMatrixInverse); A.px.value.set(1 / this.w, 1 / this.h); A.pr.value.set(P[0], P[5], 0); this.pass(this.mAO, this.ao[0]); S.t.value = this.ao[0].texture; S.px.value.set(2 / this.w, 2 / this.h); S.nf.value.set(cam.near, cam.far); this.pass(this.mSoft, this.ao[1]); O.ao.value = this.ao[1].texture; O.shade.value = look.shade ?? .85; }
    const vp = this.next ||= new THREE.Matrix4(); vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); const cut = this.last.distanceToSquared(cam.position) > 64; this.last.copy(cam.position);
    O.t.value = this.rt.texture; O.b.value = src; O.d.value = this.rt.depthTexture; O.glow.value = look.glow; O.vig.value = look.vig; O.grain.value = look.grain; O.seed.value = performance.now() % 1000 / 100; O.inv.value.copy(vp).invert(); O.prev.value.copy(this.vp); O.amt.value = this.blur && !cut && dt > 0 ? Math.min(2.2, look.blur * .0167 / dt) : 0;
    const near = cars.map(c => [(c.x - cam.position.x) ** 2 + (c.z - cam.position.z) ** 2, c]).sort((a, b) => a[0] - b[0]); for (let i = 0; i < 6; i++) { const c = near[i]?.[1]; if (c) { O.cars.value[i].set(c.x, c.y, c.z, 8.5); O.mv.value[i].set(c.vx * dt, 0, c.vz * dt); } else O.cars.value[i].set(0, -999, 0, 0); }
    this.vp.copy(vp); this.pass(this.mOut, null); R.shadowMap.autoUpdate = was;
  }
  dispose() { this.rt.depthTexture.dispose(); this.rt.dispose(); for (const l of [...this.lv, ...this.up, ...this.ao]) l.dispose(); for (const m of [this.mDown, this.mUp, this.mOut, this.mAO, this.mSoft]) m.dispose(); this.q.geometry.dispose(); }
}
