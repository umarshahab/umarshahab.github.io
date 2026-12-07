import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Abstract metallic orb with dark chrome & silver surface, subtle bronze reflections,
 * and dual orbital rings for background atmospheric integration.
 */
export default function InteractiveOrb({ pointerRef, reducedMotion, isMobile }) {
  const groupRef = useRef(null);
  const sphereRef = useRef(null);
  const ringRef = useRef(null);
  const outerRingRef = useRef(null);
  const { invalidate } = useThree();

  const segments = isMobile ? 48 : 88;

  const sculptedGeometry = useMemo(() => {
    const geom = new THREE.SphereGeometry(1.48, segments, segments);
    const pos = geom.attributes.position;
    const vertex = new THREE.Vector3();

    for (let i = 0; i < pos.count; i += 1) {
      vertex.fromBufferAttribute(pos, i);
      const dir = vertex.clone().normalize();
      const wave =
        0.05 * Math.sin(dir.x * 3.0 + dir.y * 2.2) +
        0.028 * Math.cos(dir.y * 4.0 - dir.z * 2.6) +
        0.016 * Math.sin(dir.z * 5.0 + dir.x * 1.8);
      vertex.addScaledVector(dir, wave);
      pos.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }

    geom.computeVertexNormals();
    return geom;
  }, [segments]);

  useEffect(() => {
    return () => {
      sculptedGeometry.dispose();
    };
  }, [sculptedGeometry]);

  useEffect(() => {
    invalidate();
  }, [invalidate]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    const clampedDelta = Math.min(delta, 0.05);
    const targetX = reducedMotion ? 0.12 : -pointerRef.current.y * 0.34 + 0.12;
    const targetY = reducedMotion ? -0.25 : pointerRef.current.x * 0.48 - 0.2;

    const damping = 4.2;
    const nextRotX = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      1 - Math.exp(-damping * clampedDelta)
    );
    const nextRotY = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      1 - Math.exp(-damping * clampedDelta)
    );

    const diffX = Math.abs(nextRotX - groupRef.current.rotation.x);
    const diffY = Math.abs(nextRotY - groupRef.current.rotation.y);

    groupRef.current.rotation.x = nextRotX;
    groupRef.current.rotation.y = nextRotY;

    if (!reducedMotion) {
      if (ringRef.current) ringRef.current.rotation.z += clampedDelta * 0.05;
      if (outerRingRef.current) outerRingRef.current.rotation.z -= clampedDelta * 0.035;
    }

    if (!reducedMotion && (diffX > 0.0004 || diffY > 0.0004)) {
      invalidate();
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main dark chrome & silver sculptural sphere */}
      <mesh ref={sphereRef} geometry={sculptedGeometry} castShadow={false} receiveShadow={false}>
        <meshPhysicalMaterial
          color="#262830"
          metalness={0.96}
          roughness={0.2}
          clearcoat={0.78}
          clearcoatRoughness={0.18}
          reflectivity={0.95}
          envMapIntensity={1.4}
        />
      </mesh>

      {/* Primary hairline bronze meridian ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.32, 0]}>
        <torusGeometry args={[1.92, 0.008, 12, isMobile ? 64 : 112]} />
        <meshStandardMaterial
          color="#D6A66B"
          metalness={0.92}
          roughness={0.28}
          envMapIntensity={1.15}
        />
      </mesh>

      {/* Secondary fine silver orbital ring */}
      <mesh ref={outerRingRef} rotation={[-Math.PI / 3.2, -0.42, 0.2]}>
        <torusGeometry args={[2.22, 0.005, 10, isMobile ? 64 : 112]} />
        <meshStandardMaterial
          color="#A5A5A5"
          metalness={0.9}
          roughness={0.32}
          envMapIntensity={0.95}
        />
      </mesh>
    </group>
  );
}
