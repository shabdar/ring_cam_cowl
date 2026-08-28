import type { CowlLayout, CowlSpec } from "./types";

const DEG = Math.PI / 180;

export function layout(s: CowlSpec): CowlLayout {
  const winW = s.plateWidth + s.plateClear * 2;
  const winH = s.plateHeight + s.plateClear * 2;
  const outerW = winW + s.flange * 2;
  const outerH = winH + s.flange * 2;
  const frameT = s.backThickness;
  const railDepth = 8;
  const railH = 6.5;
  const railZ0 = frameT;
  const railZ1 = frameT + railDepth;
  const railY1 = outerH / 2;
  const railY0 = railY1 - railH;
  const railW = outerW - 10;

  const innerW = Math.max(s.camWidth + 16, winW);
  const camZ0 = s.plateThickness;
  const camZ1 = camZ0 + s.camDepth;
  const lensZ = camZ1;
  const lensY = s.camHeight / 2 - s.lensFromTop;
  const lensX = 0;

  const yBottom = Math.min(-s.camHeight / 2 - 8, -outerH / 2 + 10);
  const yTop = outerH / 2 + s.roofRise;
  const sideZ = Math.max(
    railZ1 + 4,
    Math.min(camZ1 - s.sideInset, camZ1 + s.visorOverhang),
  );
  const roofZ = camZ1 + s.visorOverhang;
  const pitch = s.pitch * DEG;
  const roofYBack = yTop;
  const roofYFront = yTop - Math.tan(pitch) * roofZ;
  const roofThickV = s.wall / Math.cos(pitch);
  const dripZ = roofZ + 1.2;
  const hookGap = 0.4;

  return {
    winW,
    winH,
    outerW,
    outerH,
    frameT,
    railDepth,
    railH,
    railZ0,
    railZ1,
    railY0,
    railY1,
    railW,
    innerW,
    yBottom,
    yTop,
    lensX,
    lensY,
    lensZ,
    camZ0,
    camZ1,
    sideZ,
    roofZ,
    roofYBack,
    roofYFront,
    roofThickV,
    dripZ,
    hookGap,
    screwInset: 8,
    screwR: 2.25,
    safetyR: 1.7,
    notchW: 14,
    notchH: 10,
  };
}

export function pitchRad(spec: CowlSpec) {
  return spec.pitch * DEG;
}
