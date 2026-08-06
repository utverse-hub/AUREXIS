import * as THREE from "three";

export const STAR_MATERIAL = new THREE.PointsMaterial({
  size: 0.45,
  vertexColors: true,
  transparent: true,
  depthWrite: false,
  sizeAttenuation: true,
});