import { layout } from "./layout";
import type { CowlSpec, FovReport } from "./types";

const DEG = Math.PI / 180;

export function analyzeFov(spec: CowlSpec): FovReport {
  const L = layout(spec);
  const halfH = (spec.fovH / 2) * DEG;
  const halfV = (spec.fovV / 2) * DEG;

  const pastLens = Math.max(0.5, L.roofZ - L.lensZ);
  const visorYAtFront = L.roofYFront - L.roofThickV;
  const fovTopAtFront = L.lensY + Math.tan(halfV) * pastLens;
  const visorClear = visorYAtFront - fovTopAtFront;

  const sidePast = Math.max(0.5, L.sideZ - L.lensZ);
  const halfWidth = L.outerW / 2 - spec.wall - spec.flare;
  const fovHalfAtSide = Math.tan(halfH) * sidePast;
  const sideClear =
    spec.style === "visor"
      ? 40
      : halfWidth + spec.flare - fovHalfAtSide;

  let status: FovReport["status"] = "clear";
  let note = "The hood stays out of the advertised field of view.";
  if (visorClear < 2 || sideClear < 2) {
    status = "blocked";
    note =
      visorClear < 2
        ? "The visor drops into the vertical view. Raise the roof or flatten the pitch."
        : "The side cheeks clip the horizontal view. Shorten the sides or add flare.";
  } else if (visorClear < 8 || sideClear < 8) {
    status = "tight";
    note = "Clear, but only just. A little extra rise or less overhang would breathe.";
  }

  return { visorClear, sideClear, status, note };
}
