import type { CamPreset, CowlSpec, CowlStyle } from "./types";

export const CAM_PRESETS: CamPreset[] = [
  {
    id: "outdoor",
    name: "Outdoor Cam",
    aka: "Stick Up Cam 3rd Gen",
    blurb: "60 × 60 × 97 mm body. Matches the rectangular slide-on wall plate in your photos.",
    camWidth: 62,
    camHeight: 97,
    camDepth: 62,
    lensFromTop: 28,
    fovH: 110,
    fovV: 57,
    plateWidth: 70,
    plateHeight: 118,
    plateThickness: 9,
  },
  {
    id: "outdoor-plus",
    name: "Outdoor Cam Plus",
    blurb: "Larger body and a wider plate. Extra visor width keeps the 150° view honest.",
    camWidth: 78,
    camHeight: 118,
    camDepth: 74,
    lensFromTop: 32,
    fovH: 150,
    fovV: 80,
    plateWidth: 78,
    plateHeight: 132,
    plateThickness: 9,
  },
  {
    id: "spotlight",
    name: "Spotlight Cam",
    blurb: "Taller body with flood LEDs. The cowl covers the camera, not the light arms.",
    camWidth: 76,
    camHeight: 126,
    camDepth: 72,
    lensFromTop: 34,
    fovH: 140,
    fovV: 80,
    plateWidth: 80,
    plateHeight: 140,
    plateThickness: 10,
  },
  {
    id: "doorbell",
    name: "Video Doorbell",
    blurb: "Shallow wedge. More visor, less depth — rain off the button and the lens.",
    camWidth: 46,
    camHeight: 128,
    camDepth: 28,
    lensFromTop: 22,
    fovH: 160,
    fovV: 90,
    plateWidth: 48,
    plateHeight: 110,
    plateThickness: 12,
  },
];

export const STYLE_COPY: Record<
  CowlStyle,
  { name: string; line: string }
> = {
  visor: {
    name: "Visor",
    line: "Roof and drip only. Maximum field of view, still sheds the worst of the rain.",
  },
  hood: {
    name: "Hood",
    line: "Roof plus side cheeks that stop at the lens. The default — rain, sun, no vignetting.",
  },
  shelter: {
    name: "Shelter",
    line: "Deep sides and a flared mouth. Closest to your old tub, without boxing the lens.",
  },
};

export function defaultSpec(): CowlSpec {
  const p = CAM_PRESETS[0];
  return {
    preset: p.id,
    style: "hood",
    build: "two-piece",
    camWidth: p.camWidth,
    camHeight: p.camHeight,
    camDepth: p.camDepth,
    lensFromTop: p.lensFromTop,
    fovH: p.fovH,
    fovV: p.fovV,
    plateWidth: p.plateWidth,
    plateHeight: p.plateHeight,
    plateThickness: p.plateThickness,
    plateClear: 3,
    wall: 2.4,
    backThickness: 3.2,
    flange: 18,
    visorOverhang: 32,
    pitch: 14,
    roofRise: 16,
    sideInset: 8,
    drip: 8,
    flare: 0,
    cableNotch: true,
    drainSlots: true,
    safetyScrews: true,
    finish: "charcoal",
  };
}

export function applyPreset(spec: CowlSpec, id: CamPreset["id"]): CowlSpec {
  const p = CAM_PRESETS.find((x) => x.id === id);
  if (!p) return { ...spec, preset: "custom" };
  return {
    ...spec,
    preset: p.id,
    camWidth: p.camWidth,
    camHeight: p.camHeight,
    camDepth: p.camDepth,
    lensFromTop: p.lensFromTop,
    fovH: p.fovH,
    fovV: p.fovV,
    plateWidth: p.plateWidth,
    plateHeight: p.plateHeight,
    plateThickness: p.plateThickness,
  };
}

export function applyStyle(spec: CowlSpec, style: CowlStyle): CowlSpec {
  if (style === "visor") {
    return {
      ...spec,
      style,
      visorOverhang: 36,
      pitch: 12,
      roofRise: 14,
      sideInset: spec.camDepth + spec.plateThickness - 14,
      flare: 0,
    };
  }
  if (style === "shelter") {
    return {
      ...spec,
      style,
      visorOverhang: 26,
      pitch: 16,
      roofRise: 18,
      sideInset: 0,
      flare: 14,
    };
  }
  return {
    ...spec,
    style: "hood",
    visorOverhang: 32,
    pitch: 14,
    roofRise: 16,
    sideInset: 8,
    flare: 0,
  };
}

export const FINISH: Record<
  CowlSpec["finish"],
  { name: string; hex: string; print: string }
> = {
  charcoal: {
    name: "Charcoal",
    hex: "#2a2c2e",
    print: "Black or dark gray PETG. Best for night vision — no IR bounce.",
  },
  slate: {
    name: "Slate",
    hex: "#5c6166",
    print: "Gray PETG. Cooler in Texas sun than black, still IR-safe.",
  },
  bone: {
    name: "Bone",
    hex: "#d9d1c3",
    print: "Light PETG. Cooler on a west wall — paint the interior matte black.",
  },
  brick: {
    name: "Brick",
    hex: "#8d5a42",
    print: "Brown PETG to sit quietly on tan masonry.",
  },
};

export const A1 = {
  name: "Bambu Lab A1",
  bed: 256,
  maxZ: 256,
  nozzle: 0.4,
};
