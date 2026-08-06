"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Points } from "@react-three/drei";
import * as THREE from "three";

const STAR_COLORS = [
  new THREE.Color("#ffffff"),
  new THREE.Color("#dbe9ff"),
  new THREE.Color("#ffe8a3"),
  new THREE.Color("#ffd2a1"),
  new THREE.Color("#ffc8c8"),
];

export default function MilkyWay() {
  const galaxyRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const positions: number[] = [];
    const colors: number[] = [];

    const STAR_COUNT = 70000;

    const ARMS = 4;

    for (let i = 0; i < STAR_COUNT; i++) {
      const arm = i % ARMS;

      const radius = Math.pow(Math.random(), 0.55) * 120;

      const armAngle =
        (arm / ARMS) * Math.PI * 2;

      const twist = radius * 0.055;

      const angle =
        armAngle +
        twist +
        THREE.MathUtils.randFloatSpread(0.45);

      const x =
        Math.cos(angle) * radius +
        THREE.MathUtils.randFloatSpread(1.8);

      const z =
        Math.sin(angle) * radius +
        THREE.MathUtils.randFloatSpread(1.8);

      const y =
        THREE.MathUtils.randFloatSpread(
          2 + radius * 0.015
        );

      positions.push(x, y, z);

      const c =
        STAR_COLORS[
          Math.floor(Math.random() * STAR_COLORS.length)
        ];

      const b = THREE.MathUtils.randFloat(0.45, 1);

      colors.push(
        c.r * b,
        c.g * b,
        c.b * b
      );
    }

    return {
      positions: new Float32Array(positions),
      colors: new Float32Array(colors),
    };
  }, []);

  useFrame((_, delta) => {
    if (!galaxyRef.current) return;

    galaxyRef.current.rotation.y += delta * 0.004;
  });

  return (
    <Points
      ref={galaxyRef}
      positions={positions}
      colors={colors}
      stride={3}
      frustumCulled={false}
    >
      <pointsMaterial
        vertexColors
        size={0.28}
        sizeAttenuation
        transparent
        depthWrite={false}
      />
    </Points>
  );
}