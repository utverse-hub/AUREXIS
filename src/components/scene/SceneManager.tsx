"use client";

import Starfield from "./Starfield";
import Sun from "../celestial/Sun";

export default function SceneManager() {
  return (
    <>
      <Starfield />

      <Sun />
    </>
  );
}