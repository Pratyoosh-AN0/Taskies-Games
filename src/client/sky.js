// Air: the sky with real cloud cover, haze that glows towards the sun, and the land fading into it.
import * as THREE from 'three';
import { macro } from './tex.js';
const C = THREE.ShaderChunk, v3 = v => `vec3(${v.map(x => x.toFixed(4)).join()})`;
C.fog_pars_vertex = '#ifdef USE_FOG\nvarying float vFogDepth;varying vec3 vFogV;\n#endif'; C.fog_vertex = '#ifdef USE_FOG\nvFogDepth=-mvPosition.z;vFogV=mvPosition.xyz;\n#endif';
C.fog_pars_fragment = '#ifdef USE_FOG\nuniform vec3 fogColor;uniform float fogNear,fogFar;varying float vFogDepth;varying vec3 vFogV;\n#endif';
// Sets how the air looks for everything drawn from now on.
export function air(dir, glow, strength) { C.fog_fragment = `#ifdef USE_FOG\n{float fx=max(0.,length(vFogV)-fogNear)/(fogFar-fogNear);float ff=1.-exp(-2.6*fx);vec3 fd=normalize((vec4(vFogV,0.)*viewMatrix).xyz);float fs=max(dot(fd,${v3(dir)}),0.);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor+${v3(glow)}*(pow(fs,5.)*.5+pow(fs,24.)*.8)*${strength.toFixed(3)},ff);}\n#endif`; }

export function sky(pal, dir, glow, tier) {
  const col = s => ({ value: new THREE.Color(s) }), m = new THREE.Mesh(new THREE.SphereGeometry(2600, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { a: col(pal.top), b: col(pal.low), k: col(pal.sun), cl: col(pal.cloud), cd: col(pal.cloudD), s: { value: dir }, g: { value: new THREE.Vector3(...glow) }, mac: { value: macro() }, cov: { value: pal.cover }, gs: { value: pal.glow }, disc: { value: pal.disc } },
    vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    defines: { RICH: tier === 'high' ? 1 : 0 }, fragmentShader: `uniform vec3 a,b,k,s,g,cl,cd;uniform sampler2D mac;uniform float cov,gs,disc;varying vec3 d;
      float den(vec2 p){
#if RICH==0
return smoothstep(1.-cov,1.-cov+.34,texture2D(mac,p*.11).b*.7+texture2D(mac,p*.37+.3).b*.36);
#endif
float f=texture2D(mac,p*.11).b*.62+texture2D(mac,p*.31+.3).b*.3+texture2D(mac,p*.9+.7).g*.13+texture2D(mac,p*2.7).g*.06;return smoothstep(1.-cov,1.-cov+.34,f);}
      void main(){vec3 n=normalize(d);float h=max(n.y,0.),q=max(dot(n,s),0.);vec3 c=mix(b,a,1.-exp(-h*4.2));c=mix(c,a*.82,smoothstep(.35,1.,h));
        vec3 haze=b+g*(pow(q,5.)*.5+pow(q,24.)*.8)*gs;c=mix(c,haze,exp(-h*9.));c+=g*pow(q,8.)*.16*gs+k*(pow(q,350.)*.5+smoothstep(.99965,.9998,q)*9.)*disc;
        if(n.y>.012){vec2 p=n.xz/(n.y+.14)*1.35;float e=den(p);if(e>.003){vec2 l=s.xz*.1;
#if RICH==1
float t=clamp(e-den(p+l)*.75,0.,1.);
#else
float t=.3*(1.-e);
#endif
vec3 lit=mix(cd,cl,clamp(.28+t*1.5+(1.-e)*.45,0.,1.));lit+=g*pow(q,9.)*(1.-e)*1.1*gs;lit=mix(haze,lit,smoothstep(.0,.2,n.y));c=mix(c,lit,e*.94*smoothstep(.012,.13,n.y));}}
        gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` })); m.renderOrder = -10; m.frustumCulled = false; return m;
}
// Two lines of hills and a far tree line, each paler than the one in front.
export function horizon(pal, env, wet) {
  const p = [], c = [], haze = new THREE.Color(pal.low), T = new THREE.Color(), B = new THREE.Color(), N = (q, k) => Math.sin(q * 3 + k) * .5 + Math.sin(q * 7 + k * 2.3) * .3 + Math.sin(q * 17 + k * 1.7) * .13 + Math.sin(q * 41 + k) * .06 + Math.sin(q * 97 + k * 3) * .025;
  const ring = (r, m, y, col, top, base) => { T.set(col).lerp(haze, top); B.set(col).lerp(haze, base); for (let i = 0; i < m; i++) { const a = i / m * 6.28319, b = (i + 1) / m * 6.28319, A = [Math.cos(a) * r, Math.sin(a) * r], D = [Math.cos(b) * r, Math.sin(b) * r], ya = y(a), yb = y(b); p.push(A[0], -30, A[1], D[0], -30, D[1], D[0], yb, D[1], A[0], -30, A[1], D[0], yb, D[1], A[0], ya, A[1]); for (const k of [B, B, T, B, T, T]) c.push(k.r, k.g, k.b); } };
  const tall = env === 'hills' ? 3.1 : env === 'coast' ? .5 : 1; ring(2300, 260, q => tall * (95 + 90 * N(q, 1)), pal.hill[1], .62, .97); ring(1900, 300, q => tall * (48 + 62 * N(q, 4)), pal.hill[0], .45, .93); if (env !== 'coast') ring(1250, 900, q => 13 + 5 * N(q * 2, 2) + 3.4 * Math.abs(Math.sin(q * 190)) + 2.6 * Math.abs(Math.sin(q * 311)), wet ? '#1c231f' : pal.grove, .42, .7);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })); m.renderOrder = -8; m.frustumCulled = false; return m;
}
