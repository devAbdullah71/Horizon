import type * as T from 'three';

type Three = typeof T;

/**
 * The hero "rising sun": a pearl-to-electric-blue sphere sitting on the
 * horizon line, one thin orbit ring, and a single point of light travelling
 * along it (the lead, as in the logo). Kept deliberately quiet: no particles,
 * no bloom, one slow surface shimmer.
 *
 * Plain Three.js so the same scene can be mounted by React Three Fiber
 * (HeroOrb.tsx, via <primitive>) or by a bare renderer. Three is passed in,
 * so this module adds no import of its own and can be code-split freely. Shaders are written
 * GLSL1-style; Three converts them for WebGL2, so don't set glslVersion.
 */
const VERT = /* glsl */ `
varying vec3 vN;
varying vec3 vV;
varying vec3 vP;
void main() {
  vN = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vV = normalize(-mv.xyz);
  vP = position;
  gl_Position = projectionMatrix * mv;
}`;

const FRAG = /* glsl */ `
uniform float uTime;
varying vec3 vN;
varying vec3 vV;
varying vec3 vP;
void main() {
  vec3 L = normalize(vec3(-0.55, 0.75, 0.65));
  float diff = max(dot(vN, L), 0.0);
  float fres = pow(1.0 - max(dot(vN, vV), 0.0), 2.6);
  float spec = pow(max(dot(reflect(-L, vN), vV), 0.0), 28.0);
  vec3 deep  = vec3(0.07, 0.17, 0.62);
  vec3 elec  = vec3(0.14, 0.34, 0.96);
  vec3 pearl = vec3(0.95, 0.97, 1.0);
  vec3 col = mix(deep, elec, smoothstep(-0.6, 0.5, vN.y * 0.5 + diff * 0.7));
  col = mix(col, pearl, smoothstep(0.42, 1.0, diff) * 0.88);
  float band = sin(vP.y * 3.2 + vP.x * 1.4 + uTime * 0.22) * 0.5 + 0.5;
  col += band * 0.035;
  col += vec3(0.13, 0.72, 0.85) * fres * 0.5;
  col += spec * 0.3;
  gl_FragColor = vec4(col, 1.0);
}`;

const HALO_FRAG = /* glsl */ `
varying vec2 vUv;
void main() {
  float d = length(vUv - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.25, d) * 0.22;
  gl_FragColor = vec4(0.14, 0.34, 0.96, a);
}`;
const HALO_VERT = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

export interface OrbScene {
  root: T.Group;
  /** t: seconds since start; px/py: pointer in -1..1; still: reduced motion */
  update: (t: number, dt: number, px: number, py: number, still?: boolean) => void;
  dispose: () => void;
}

const REST_Y = -0.62;
const START_Y = -1.9;

export function createOrbScene(THREE: Three): OrbScene {
  const root = new THREE.Group();
  const tilt = new THREE.Group();
  root.add(tilt);
  root.position.set(0.42, START_Y, 0);
  root.scale.setScalar(0.88);

  const uniforms = { uTime: { value: 0 } };
  const sphereGeo = new THREE.SphereGeometry(1, 96, 96);
  const sphereMat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms });
  const sphere = new THREE.Mesh(sphereGeo, sphereMat);
  tilt.add(sphere);

  const haloGeo = new THREE.PlaneGeometry(4.2, 4.2);
  const haloMat = new THREE.ShaderMaterial({ vertexShader: HALO_VERT, fragmentShader: HALO_FRAG, transparent: true, depthWrite: false });
  const halo = new THREE.Mesh(haloGeo, haloMat);
  halo.position.z = -1.2;
  halo.renderOrder = -1;
  root.add(halo);

  const ring = new THREE.Group();
  ring.rotation.set(1.22, 0.18, -0.12);
  tilt.add(ring);
  const ringGeo = new THREE.RingGeometry(1.5, 1.512, 160);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x9db4ff, transparent: true, opacity: 0.7, side: THREE.DoubleSide });
  ring.add(new THREE.Mesh(ringGeo, ringMat));
  const dotGeo = new THREE.SphereGeometry(0.04, 20, 20);
  const dotMat = new THREE.MeshBasicMaterial({ color: 0x22b8d9 });
  const dot = new THREE.Mesh(dotGeo, dotMat);
  ring.add(dot);

  let rise = 0;
  const update: OrbScene['update'] = (t, dt, px, py, still) => {
    rise = still ? 1 : Math.min(1, rise + dt / 2.2);
    const e = 1 - Math.pow(1 - rise, 4);
    root.position.y = START_Y + (REST_Y - START_Y) * e;
    uniforms.uTime.value = still ? 6 : t;
    const k = Math.min(1, dt * 2.5);
    tilt.rotation.y += (px * 0.22 - tilt.rotation.y) * k;
    tilt.rotation.x += (-py * 0.12 - tilt.rotation.x) * k;
    sphere.rotation.y = still ? 0.4 : t * 0.05;
    const a = still ? 2.2 : t * 0.35 + 1.2;
    dot.position.set(Math.cos(a) * 1.506, Math.sin(a) * 1.506, 0);
  };

  const dispose = () => {
    [sphereGeo, haloGeo, ringGeo, dotGeo].forEach((g) => g.dispose());
    [sphereMat, haloMat, ringMat, dotMat].forEach((m) => m.dispose());
  };

  return { root, update, dispose };
}

export function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}
