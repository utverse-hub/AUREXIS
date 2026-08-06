"use client";

import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

import Starfield from "./Starfield";

export default function SpaceCanvas() {
  return (
    <Canvas
      camera={{
        position: [0, 0, 40],
        fov: 75,
      }}
      gl={{
        antialias: true,
      }}
      dpr={[1, 2]}
    >
      <color attach="background" args={["#000000"]} />

      <ambientLight intensity={0.3} />

      <Starfield />

      <EffectComposer>
        <Bloom
          intensity={0.8}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
        />
      </EffectComposer>
    </Canvas>
  );
}