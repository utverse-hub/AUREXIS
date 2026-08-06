"use client";

import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";

import SceneManager from "./SceneManager";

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

      <SceneManager />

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