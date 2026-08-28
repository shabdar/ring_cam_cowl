import { layout } from "./layout";
import { A1 } from "./presets";
import type { CowlSpec, PartPrint, PrintReport } from "./types";

const PETG = 1.27;

function part(
  name: string,
  w: number,
  h: number,
  d: number,
  volumeCm3: number,
  orientation: string,
): PartPrint {
  const grams = volumeCm3 * PETG;
  return {
    name,
    w,
    d,
    h,
    volumeCm3,
    grams,
    fitsA1: [w, h, d].every((x) => x <= A1.bed + 0.4),
    orientation,
  };
}

export function analyzePrint(spec: CowlSpec): PrintReport {
  const L = layout(spec);
  const frameW = L.outerW;
  const frameH = L.outerH;
  const frameD = L.railZ1 + 2;
  const frameVol =
    ((frameW * frameH - L.winW * L.winH) * L.frameT +
      L.railW * L.railH * L.railDepth) /
    1000;

  const canopyW = L.outerW + spec.flare * 2;
  const canopyH = L.roofYBack - L.yBottom + spec.drip;
  const canopyD = L.dripZ;
  const wallArea =
    2 * (canopyH * L.sideZ) + canopyW * Math.hypot(L.roofZ, L.roofYBack - L.roofYFront);
  const canopyVol = (wallArea * spec.wall) / 1000;

  const frame = part(
    "Frame",
    frameW,
    frameH,
    frameD,
    Math.max(frameVol, 8),
    "Back flat on the bed. No supports.",
  );
  const canopy = part(
    "Canopy",
    canopyW,
    canopyH,
    canopyD,
    Math.max(canopyVol, 12),
    "Hook / back down. Tree supports, build plate only.",
  );
  const grams = frame.grams + canopy.grams;
  const minutes = Math.round(12 + grams * 1.7);
  return {
    frame,
    canopy,
    combined: part(
      "Both",
      Math.max(frame.w, canopy.w),
      Math.max(frame.h, canopy.h),
      Math.max(frame.d, canopy.d),
      frame.volumeCm3 + canopy.volumeCm3,
      "Two objects on one plate, or print separately.",
    ),
    fitsA1: frame.fitsA1 && canopy.fitsA1,
    grams,
    minutes,
  };
}

export const BAMBU_RECIPE = {
  printer: "Bambu Lab A1",
  nozzle: "0.4 mm",
  layer: "0.20 mm",
  filament: "PETG (Bambu PETG Basic or HF)",
  nozzleTemp: "250 °C",
  bedTemp: "70 °C",
  walls: 3,
  infill: "25% gyroid",
  supports: "Frame: none. Canopy: tree, build plate only.",
  brim: "None, unless the frame warps — then 5 mm inner/outer.",
  cooling: "30–40% part cooling after layer 3",
  notes: [
    "Do not use PLA outdoors. Texas sun will sag it.",
    "ASA is more UV-proof, but the A1 is open-frame — PETG is the honest choice.",
    "Print the canopy in black or dark gray so night vision does not bounce IR off the visor.",
    "If the camera bakes on a west wall, print bone/slate and paint the interior matte black.",
    "A light coat of outdoor UV clear (Spar urethane or similar) after a 24 h dry adds years.",
  ],
};
