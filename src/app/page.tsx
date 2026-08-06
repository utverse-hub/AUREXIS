"use client";

import { useEffect } from "react";

import SpaceCanvas from "@/components/scene/SpaceCanvas";
import { Engine } from "@/engine/core/Engine";

export default function Home() {
  useEffect(() => {
    Engine.start();
  }, []);

  return (
    <main className="w-screen h-screen">
      <SpaceCanvas />
    </main>
  );
}