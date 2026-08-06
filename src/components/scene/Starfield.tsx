"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Points } from "@react-three/drei";
import * as THREE from "three";

import { generateStars } from "@/engine/stars/StarGenerator";

export default function Starfield() {
  const starsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    return generateStars(15000);
  }, []);

  useFrame((_, delta) => {
    if (!starsRef.current) return;

    // Cinematic slow drift
    starsRef.current.rotation.y += delta * 0.008;
    starsRef.current.rotation.x += delta * 0.002;
  });

  return (
    <Points
      ref={starsRef}
      positions={positions}
      colors={colors}
      stride={3}
      frustumCulled={false}
    >
      <pointsMaterial
        vertexColors
        size={0.45}
        sizeAttenuation
        transparent
        depthWrite={false}
      />
    </Points>
  );
}