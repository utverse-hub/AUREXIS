"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function CinematicCamera() {
  const { camera, mouse } = useThree();

  const target = useRef(new THREE.Vector3());

  // Camera starts high above the galaxy
  const current = useRef(
    new THREE.Vector3(0, 90, 90)
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // Floating effect
    target.current.set(
      Math.sin(t * 0.15) * 4 + mouse.x * 3,
      70 + Math.sin(t * 0.08) * 3,
      70 + Math.cos(t * 0.12) * 4
    );

    camera.position.lerp(target.current, 0.03);

    // Look towards galaxy center
    camera.lookAt(0, 0, 0);
  });

  return null;
}