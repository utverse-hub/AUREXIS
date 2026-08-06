"use client";

import { Sphere } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

import { EARTH_CONFIG } from "@/engine/solar-system/EarthConfig";

export default function Earth() {
  const orbitRef = useRef<THREE.Group>(null);
  const earthRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    orbitRef.current?.rotateY(delta * EARTH_CONFIG.orbitSpeed);
    earthRef.current?.rotateY(delta * EARTH_CONFIG.rotationSpeed);
  });

  return (
    <group ref={orbitRef}>
      <mesh position={[EARTH_CONFIG.distanceFromSun, 0, 0]}>
        <Sphere
          ref={earthRef}
          args={[EARTH_CONFIG.radius, 64, 64]}
        >
          <meshStandardMaterial color="#3b82f6" />
        </Sphere>
      </mesh>
    </group>
  );
}