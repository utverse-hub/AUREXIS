"use client";

import CinematicCamera from "./CinematicCamera";

import MilkyWay from "../galaxy/MilkyWay";

import Sun from "../celestial/Sun";

export default function SceneManager() {
  return (
    <>
      <CinematicCamera />

      <MilkyWay />

      <Sun />
    </>
  );
}