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

    sunRef.current.rotation.y += delta * SUN_CONFIG.rotationSpeed;
  });

  return (
    <>
      {/* Sun Light */}
      <pointLight
        position={[0, 0, 0]}
        intensity={SUN_CONFIG.lightIntensity}
        color={SUN_CONFIG.color}
        distance={300}
      />

      {/* Outer Glow */}
      <Sphere
        args={[
          SUN_CONFIG.radius * SUN_CONFIG.glowScale,
          64,
          64,
        ]}
      >
        <meshBasicMaterial
          color={SUN_CONFIG.color}
          transparent
          opacity={SUN_CONFIG.glowOpacity}
          side={THREE.BackSide}
          depthWrite={false}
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