import React, { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import InteractiveOrb from './InteractiveOrb';

/**
 * Lazy-loaded Three.js / React Three Fiber scene wrapper for the signature orb.
 * Uses procedural Lightformers inside <Environment> for reliable offline & CDN-free studio reflections.
 */
export default function OrbScene({ reducedMotion }) {
  const containerRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const canvasInvalidateRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const handlePointerMove = (event) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (event.clientX - cx) / Math.max(window.innerWidth * 0.45, 240)));
      const ny = Math.max(-1, Math.min(1, (event.clientY - cy) / Math.max(window.innerHeight * 0.45, 240)));

      pointerRef.current.x = nx;
      pointerRef.current.y = ny;

      if (canvasInvalidateRef.current) {
        canvasInvalidateRef.current();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full select-none"
      aria-label="Interactive 3D metallic orb visual"
    >
      <Canvas
        frameloop="demand"
        dpr={isMobile ? [1, 1.35] : [1, 2]}
        camera={{ position: [0, 0, 4.9], fov: 38 }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ invalidate }) => {
          canvasInvalidateRef.current = invalidate;
          invalidate();
        }}
      >
        {/* Studio lighting rig: cool silver key, warm bronze rim, deep obsidian fill */}
        <ambientLight intensity={0.22} color="#E8E6E1" />
        <directionalLight position={[4.5, 4.0, 4.0]} intensity={1.35} color="#E8E6E1" />
        <directionalLight position={[-4.5, -2.5, 2.5]} intensity={0.85} color="#D6A66B" />
        <pointLight position={[0, 3.5, -3.5]} intensity={1.1} color="#A5A5A5" />

        {/* Procedural studio environment for metallic chrome & bronze reflections */}
        <Environment resolution={isMobile ? 128 : 256} frames={1}>
          <color attach="background" args={['#101114']} />
          {/* Overhead cool silver softbox */}
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#E8E6E1"
            scale={[6, 2, 1]}
            position={[0, 5, 2]}
            rotation={[Math.PI / 2.4, 0, 0]}
          />
          {/* Left silver edge strip */}
          <Lightformer
            form="rect"
            intensity={1.9}
            color="#C8CBD2"
            scale={[2, 7, 1]}
            position={[-5, 1, 1]}
            rotation={[0, Math.PI / 2, 0]}
          />
          {/* Right warm bronze accent strip */}
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#D6A66B"
            scale={[2.2, 6, 1]}
            position={[5, -1, 1.5]}
            rotation={[0, -Math.PI / 2.2, 0]}
          />
          {/* Subtle lower bronze bounce */}
          <Lightformer
            form="ring"
            intensity={1.1}
            color="#D6A66B"
            scale={4}
            position={[0, -4.5, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          />
        </Environment>

        <InteractiveOrb
          pointerRef={pointerRef}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />
      </Canvas>
    </div>
  );
}
