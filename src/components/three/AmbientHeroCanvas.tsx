"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function OrbitalLattice() {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const elapsedRef = useRef(0);

  const particlePositions = useMemo(() => {
    const count = 240;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.45 + ((i % 5) - 2) * 0.08;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05);
    elapsedRef.current += safeDelta;
    const t = elapsedRef.current;
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.24;
      const targetY = state.pointer.x * 0.34;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.04
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY + t * 0.09,
        0.04
      );
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= safeDelta * 0.14;
      innerRef.current.rotation.z += safeDelta * 0.08;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y += safeDelta * 0.04;
    }
  });

  return (
    <group ref={groupRef} position={[1.45, 0.05, 0]}>
      {/* Outer architectural wireframe */}
      <mesh>
        <icosahedronGeometry args={[1.95, 2]} />
        <meshBasicMaterial
          color="#6366f1"
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>

      {/* Inner core */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial
          color="#10b981"
          wireframe
          transparent
          opacity={0.24}
        />
      </mesh>

      {/* Fibonacci node shell */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.032}
          color="#a5b4fc"
          transparent
          opacity={0.75}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export default function AmbientHeroCanvas() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.4], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full pointer-events-none"
    >
      <ambientLight intensity={0.7} />
      <OrbitalLattice />
    </Canvas>
  );
}
