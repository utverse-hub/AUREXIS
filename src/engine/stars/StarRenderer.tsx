"use client";

import { Points } from "@react-three/drei";
import { STAR_MATERIAL } from "./StarMaterial";

interface StarRendererProps {
  positions: Float32Array;
  colors: Float32Array;
}

export default function StarRenderer({
  positions,
  colors,
}: StarRendererProps) {
  return (
    <Points
      positions={positions}
      colors={colors}
      stride={3}
      frustumCulled={false}
    >
      <primitive object={STAR_MATERIAL} attach="material" />
    </Points>
  );
}