export type CamPresetId =
  | "outdoor"
  | "outdoor-plus"
  | "spotlight"
  | "doorbell"
  | "custom";

export type CowlStyle = "visor" | "hood" | "shelter";

export type BuildMode = "two-piece" | "single";

export type CowlFinish = "charcoal" | "slate" | "bone" | "brick";

export interface CowlSpec {
  preset: CamPresetId;
  style: CowlStyle;
  build: BuildMode;

  camWidth: number;
  camHeight: number;
  camDepth: number;
  lensFromTop: number;
  fovH: number;
  fovV: number;

  plateWidth: number;
  plateHeight: number;
  plateThickness: number;
  plateClear: number;

  wall: number;
  backThickness: number;
  flange: number;
  visorOverhang: number;
  pitch: number;
  roofRise: number;
  sideInset: number;
  drip: number;
  flare: number;
  cableNotch: boolean;
  drainSlots: boolean;
  safetyScrews: boolean;

  finish: CowlFinish;
}

export interface CamPreset {
  id: CamPresetId;
  name: string;
  aka?: string;
  blurb: string;
  camWidth: number;
  camHeight: number;
  camDepth: number;
  lensFromTop: number;
  fovH: number;
  fovV: number;
  plateWidth: number;
  plateHeight: number;
  plateThickness: number;
}

export interface CowlLayout {
  winW: number;
  winH: number;
  outerW: number;
  outerH: number;
  frameT: number;
  railDepth: number;
  railH: number;
  railZ0: number;
  railZ1: number;
  railY0: number;
  railY1: number;
  railW: number;
  innerW: number;
  yBottom: number;
  yTop: number;
  lensX: number;
  lensY: number;
  lensZ: number;
  camZ0: number;
  camZ1: number;
  sideZ: number;
  roofZ: number;
  roofYBack: number;
  roofYFront: number;
  roofThickV: number;
  dripZ: number;
  hookGap: number;
  screwInset: number;
  screwR: number;
  safetyR: number;
  notchW: number;
  notchH: number;
}

export interface FovReport {
  visorClear: number;
  sideClear: number;
  status: "clear" | "tight" | "blocked";
  note: string;
}

export interface PrintReport {
  frame: PartPrint;
  canopy: PartPrint;
  combined: PartPrint;
  fitsA1: boolean;
  grams: number;
  minutes: number;
}

export interface PartPrint {
  name: string;
  w: number;
  d: number;
  h: number;
  volumeCm3: number;
  grams: number;
  fitsA1: boolean;
  orientation: string;
}
