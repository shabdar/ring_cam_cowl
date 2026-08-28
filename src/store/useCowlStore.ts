import { create } from "zustand";
import { applyPreset, applyStyle, defaultSpec } from "@/lib/cowl/presets";
import type {
  BuildMode,
  CamPresetId,
  CowlFinish,
  CowlSpec,
  CowlStyle,
} from "@/lib/cowl/types";

export type StudioTab = "design" | "print" | "install";
export type ViewMode = "solid" | "ghost" | "cutaway";

interface CowlState {
  spec: CowlSpec;
  tab: StudioTab;
  view: ViewMode;
  exploded: boolean;
  showFov: boolean;
  showCamera: boolean;
  intro: boolean;
  setSpec: (patch: Partial<CowlSpec>) => void;
  setPreset: (id: CamPresetId) => void;
  setStyle: (style: CowlStyle) => void;
  setBuild: (build: BuildMode) => void;
  setFinish: (finish: CowlFinish) => void;
  setTab: (tab: StudioTab) => void;
  setView: (view: ViewMode) => void;
  setExploded: (v: boolean) => void;
  setShowFov: (v: boolean) => void;
  setShowCamera: (v: boolean) => void;
  dismissIntro: () => void;
  reset: () => void;
}

export const useCowlStore = create<CowlState>()((set) => ({
  spec: defaultSpec(),
  tab: "design",
  view: "solid",
  exploded: false,
  showFov: true,
  showCamera: true,
  intro: true,
  setSpec: (patch) => set((s) => ({ spec: { ...s.spec, ...patch } })),
  setPreset: (id) => set((s) => ({ spec: applyPreset(s.spec, id) })),
  setStyle: (style) => set((s) => ({ spec: applyStyle(s.spec, style) })),
  setBuild: (build) => set((s) => ({ spec: { ...s.spec, build } })),
  setFinish: (finish) => set((s) => ({ spec: { ...s.spec, finish } })),
  setTab: (tab) => set({ tab }),
  setView: (view) => set({ view }),
  setExploded: (exploded) => set({ exploded }),
  setShowFov: (showFov) => set({ showFov }),
  setShowCamera: (showCamera) => set({ showCamera }),
  dismissIntro: () => set({ intro: false }),
  reset: () => set({ spec: defaultSpec() }),
}));
