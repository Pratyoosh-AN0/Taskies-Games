import * as THREE from 'three';
import { ART } from './artDirection';

/**
 * One Lambert material for every box in the city. A per-instance `aKind` float (MaterialId)
 * selects a procedural surface in the fragment shader, so it adds no textures or draw calls.
 * 0 plain, 1 glass, 2 wood, 3 brick, 4 concrete, 5 steel.
 */
export function createCellMaterial(): THREE.MeshLambertMaterial {
  const mat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uSunDir = { value: new THREE.Vector3(...ART.sunDir).normalize() };
    shader.uniforms.uSkyTop = { value: new THREE.Color(ART.skyTopHex) };
    shader.uniforms.uSkyLow = { value: new THREE.Color(ART.horizonHex) };
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute float aKind;
        varying float vKind; varying vec2 vCellUv; varying vec3 vWPos; varying vec3 vWNormal; varying float vSeed;`,
      )
      .replace(
        '#include <project_vertex>',
        `#include <project_vertex>
        vKind = aKind; vCellUv = uv;
        mat4 cellM = modelMatrix;
        #ifdef USE_INSTANCING
          cellM = modelMatrix * instanceMatrix;
          vec3 ip = floor(instanceMatrix[3].xyz);
          vSeed = fract(sin(dot(ip, vec3(12.99, 78.23, 37.72))) * 43758.55);
        #else
          vSeed = 0.5;
        #endif
        vWPos = (cellM * vec4(position, 1.0)).xyz;
        vWNormal = normalize(mat3(cellM) * normal);`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec3 uSunDir, uSkyTop, uSkyLow;
        varying float vKind; varying vec2 vCellUv; varying vec3 vWPos; varying vec3 vWNormal; varying float vSeed;
        float box(vec2 p, float e, float w){ vec2 d = min(p, 1.0 - p); return smoothstep(e - w, e + w, min(d.x, d.y)); }`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec3 wn = normalize(vWNormal);
        float px = max(fwidth(vCellUv.x), fwidth(vCellUv.y));
        float detail = 1.0 - smoothstep(0.10, 0.32, px);      // fade detail before it can shimmer
        float side = 1.0 - step(0.5, abs(wn.y));
        float w = px * 0.75 + 0.002;
        float glassMask = 0.0;
        if (vKind > 0.5 && vKind < 1.5) {
          float pane = mix(1.0, box(vCellUv, 0.085, w), side * detail);
          float sill = smoothstep(0.16, 0.14, vCellUv.y) * smoothstep(0.02, 0.05, vCellUv.y) * detail * side;
          vec3 frame = vec3(0.93, 0.87, 0.77);
          vec3 inside = mix(vec3(0.03, 0.09, 0.14), diffuseColor.rgb * 0.42, vCellUv.y);
          diffuseColor.rgb = mix(frame, inside, pane);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.99, 0.94, 0.84), sill);
          glassMask = pane;
        } else if (vKind > 2.5 && vKind < 3.5) {
          vec2 b = vCellUv * vec2(3.0, 6.0); b.x += 0.5 * mod(floor(b.y), 2.0);
          vec2 g = abs(fract(b) - 0.5);
          float mortar = max(smoothstep(0.44, 0.48, g.x), smoothstep(0.38, 0.46, g.y));
          float tone = fract(sin(dot(floor(b), vec2(7.1, 3.7)) + vSeed * 40.0) * 91.7);
          float near = 1.0 - smoothstep(0.02, 0.09, px);
          diffuseColor.rgb *= 1.0 + (tone - 0.5) * 0.22 * near;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.62 + 0.10, mortar * near * 0.8);
        } else if (vKind > 1.5) {
          diffuseColor.rgb *= 0.96 + 0.08 * vSeed;
          float seam = box(vCellUv, 0.018, w);
          diffuseColor.rgb *= mix(1.0, mix(0.80, 1.0, seam), detail);
        }
        // Grounding: baked-looking occlusion toward street level, where cheap games look floaty
        float ao = mix(0.62, 1.0, smoothstep(0.0, 2.6, vWPos.y));
        diffuseColor.rgb *= mix(1.0, ao, side);`,
      )
      .replace(
        '#include <opaque_fragment>',
        `if (glassMask > 0.0) {
          vec3 V = normalize(vWPos - cameraPosition);
          vec3 R = reflect(V, wn);
          float fres = 0.22 + 0.78 * pow(1.0 - clamp(dot(-V, wn), 0.0, 1.0), 3.0);
          vec3 sky = mix(uSkyLow, uSkyTop, smoothstep(-0.05, 0.65, R.y + (vSeed - 0.5) * 0.12));
          float sun = pow(max(dot(R, uSunDir), 0.0), 90.0) * 5.0;
          outgoingLight = mix(outgoingLight, sky * 0.95, fres * glassMask * 0.85) + vec3(1.0, 0.76, 0.42) * sun * glassMask;
          if (vSeed > 0.86) outgoingLight += vec3(1.0, 0.58, 0.20) * 0.55 * glassMask * (0.5 + 0.5 * vCellUv.y);
        }
        #include <opaque_fragment>`,
      );
  };
  mat.customProgramCacheKey = () => 'city-cell-v1';
  return mat;
}

/** Unit box with its own per-instance kind buffer. */
export function createKindBox(capacity: number): { geo: THREE.BoxGeometry; kinds: THREE.InstancedBufferAttribute } {
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const kinds = new THREE.InstancedBufferAttribute(new Float32Array(capacity), 1);
  kinds.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('aKind', kinds);
  return { geo, kinds };
}
