"use client";

import { Sphere } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

import { SUN_CONFIG } from "@/engine/solar-system/SunConfig";

export default function Sun() {
  const sunRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!sunRef.current) return;

    // Slow cinematic rotation
    sunRef.current.rotation.y += delta * 0.12;
  });

  return (
    <>
      <pointLight
        position={[0, 0, 0]}
        intensity={SUN_CONFIG.lightIntensity}
        color={SUN_CONFIG.color}
      />

      {/* Glow Layer */}
      <Sphere args={[SUN_CONFIG.radius * 1.25, 64, 64]}>
        <meshBasicMaterial
          color={SUN_CONFIG.color}
          transparent
          opacity={0.15}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Sun Core */}
      <Sphere
        ref={sunRef}
        args={[SUN_CONFIG.radius, 64, 64]}
      >
        <meshBasicMaterial color={SUN_CONFIG.color} />
      </Sphere>
    </>
  );
}