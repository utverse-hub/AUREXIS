import * as THREE from "three";
import { STAR_COLORS } from "./StarColors";
import { generateGalaxyPosition } from "./StarDistribution";
import type { StarData } from "./types";

export function generateStars(count = 15000): StarData {
  const positions: number[] = [];
  const colors: number[] = [];

  for (let i = 0; i < count; i++) {
    const { x, y, z } = generateGalaxyPosition();

    positions.push(x, y, z);

    const color =
      STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];

    const brightness = THREE.MathUtils.randFloat(0.4, 1);

    colors.push(
      color.r * brightness,
      color.g * brightness,
      color.b * brightness
    );
  }

  return {
    positions: new Float32Array(positions),
    colors: new Float32Array(colors),
  };
}