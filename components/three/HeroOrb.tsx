'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import ErrorBoundary from '@/components/ErrorBoundary';
import { createOrbScene, hasWebGL } from './orbScene';

type P = { x: number; y: number };

function Orb({ pointer, still }: { pointer: RefObject<P>; still: boolean }) {
  const scene = useMemo(() => createOrbScene(THREE), []);
  useEffect(() => () => scene.dispose(), [scene]);
  useFrame((state, dt) => {
    const p = pointer.current ?? { x: 0, y: 0 };
    scene.update(state.clock.elapsedTime, Math.min(dt, 0.05), p.x, p.y, still);
  });
  return <primitive object={scene.root} />;
}

/**
 * React Three Fiber wrapper for the hero orb. Pauses when scrolled out of
 * view, follows the pointer gently, and stays still for reduced motion.
 * Falls back to a CSS sphere if WebGL is unavailable or errors.
 */
export default function HeroOrb() {
  const host = useRef<HTMLDivElement>(null);
  const pointer = useRef<P>({ x: 0, y: 0 });
  const [ok, setOk] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(true);
  const [still, setStill] = useState(false);

  useEffect(() => {
    setOk(hasWebGL());
    setStill(matchMedia('(prefers-reduced-motion: reduce)').matches);
    const move = (e: PointerEvent) => {
      pointer.current = { x: (e.clientX / innerWidth) * 2 - 1, y: (e.clientY / innerHeight) * 2 - 1 };
    };
    addEventListener('pointermove', move, { passive: true });
    const io = new IntersectionObserver(([en]) => setVisible(en.isIntersecting));
    if (host.current) io.observe(host.current);
    return () => { removeEventListener('pointermove', move); io.disconnect(); };
  }, []);

  const fallback = <div className="orb-fallback" />;
  return (
    <div ref={host} className="orb-wrap" aria-hidden>
      {ok === false && fallback}
      {ok && (
        <ErrorBoundary fallback={fallback}>
          <Canvas
            flat
            linear
            dpr={[1, 1.75]}
            gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
            camera={{ position: [0, 0, 5.4], fov: 34 }}
            frameloop={visible ? (still ? 'demand' : 'always') : 'never'}
            onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
          >
            <Orb pointer={pointer} still={still} />
          </Canvas>
        </ErrorBoundary>
      )}
    </div>
  );
}
