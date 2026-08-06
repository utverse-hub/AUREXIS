import * as THREE from "three";

export function generateGalaxyPosition() {
  // Distance from center
  const radius = Math.pow(Math.random(), 0.55) * 260;

  // Spiral angle
  const angle = radius * 0.055 + Math.random() * 0.7;

  // Galaxy thickness
  const height = THREE.MathUtils.randFloatSpread(18);

  // Random offsets
  const offsetX = THREE.MathUtils.randFloatSpread(8);
  const offsetZ = THREE.MathUtils.randFloatSpread(8);

  return {
    x: Math.cos(angle) * radius + offsetX,
    y: height,
    z: Math.sin(angle) * radius + offsetZ,
  };
}