'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Final-CTA background (OGL): a slow, low-contrast horizon glow on navy, a
 * soft light just below the fold with two faint arcs. No pointer tracking,
 * no particles: it should read as lighting, not as an effect.
 */
const VERT = `attribute vec2 uv; attribute vec2 position; varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position, 0.0, 1.0); }`;
const FRAG = `
precision highp float;
uniform float uTime; uniform vec2 uRes; varying vec2 vUv;
void main(){
  vec2 p = vUv - vec2(0.5, -0.05);
  p.x *= uRes.x / uRes.y;
  float d = length(p * vec2(0.62, 1.0));
  vec3 col = vec3(0.039, 0.078, 0.188);
  float breathe = 0.9 + 0.1 * sin(uTime * 0.35);
  col += vec3(0.14, 0.34, 0.96) * smoothstep(0.95, 0.0, d) * 0.3 * breathe;
  col += vec3(0.13, 0.72, 0.85) * smoothstep(0.32, 0.0, d) * 0.12;
  float arc1 = smoothstep(0.004, 0.0, abs(d - 0.62)) * 0.10;
  float arc2 = smoothstep(0.004, 0.0, abs(d - 0.86)) * 0.06;
  col += vec3(0.6, 0.72, 1.0) * (arc1 + arc2);
  gl_FragColor = vec4(col, 1.0);
}`;

export default function HorizonGlow() {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    (async () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let O: any;
      try { O = await import('ogl'); } catch { setFailed(true); return; }
      if (disposed || !host.current) return;
      const el = host.current;
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let renderer: any;
      try { renderer = new O.Renderer({ dpr: Math.min(devicePixelRatio || 1, 1.5), alpha: false }); } catch { setFailed(true); return; }
      const gl = renderer.gl;
      el.appendChild(gl.canvas as HTMLCanvasElement);
      const uniforms = { uTime: { value: 0 }, uRes: { value: [1, 1] } };
      const program = new O.Program(gl, { vertex: VERT, fragment: FRAG, uniforms });
      const mesh = new O.Mesh(gl, { geometry: new O.Triangle(gl), program });
      const size = () => { renderer.setSize(el.clientWidth, el.clientHeight); uniforms.uRes.value = [el.clientWidth, el.clientHeight]; if (reduce) renderer.render({ scene: mesh }); };
      size();
      const ro = new ResizeObserver(size);
      ro.observe(el);
      let visible = false;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
      io.observe(el);
      let raf = 0;
      const t0 = performance.now();
      const frame = (t: number) => {
        raf = requestAnimationFrame(frame);
        if (!visible || document.hidden) return;
        uniforms.uTime.value = (t - t0) / 1000;
        renderer.render({ scene: mesh });
      };
      if (!reduce) raf = requestAnimationFrame(frame);
      cleanup = () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); (gl.canvas as HTMLCanvasElement).remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); };
    })();
    return () => { disposed = true; cleanup(); };
  }, []);
  return <div ref={host} className="cta-bg" aria-hidden>{failed && <div className="cta-bg-fallback" />}</div>;
}
