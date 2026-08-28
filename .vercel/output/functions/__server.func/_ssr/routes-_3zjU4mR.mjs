import { i as __toESM } from "../_runtime.mjs";
import { o as require_jsx_runtime, r as Slot, s as require_react } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as create } from "../_libs/zustand.mjs";
import { a as Download, i as Ghost, n as Sun, o as CloudRain, r as Scissors } from "../_libs/lucide-react.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as Root } from "../_libs/radix-ui__react-separator.mjs";
import { i as SliderTrack, n as SliderRange, r as SliderThumb, t as Slider$1 } from "../_libs/@radix-ui/react-slider+[...].mjs";
import { n as SwitchThumb, t as Switch$1 } from "../_libs/radix-ui__react-switch.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-_3zjU4mR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var DEG$1 = Math.PI / 180;
function layout(s) {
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
	const sideZ = Math.max(railZ1 + 4, Math.min(camZ1 - s.sideInset, camZ1 + s.visorOverhang));
	const roofZ = camZ1 + s.visorOverhang;
	const pitch = s.pitch * DEG$1;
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
		roofYBack: yTop,
		roofYFront: yTop - Math.tan(pitch) * roofZ,
		roofThickV: s.wall / Math.cos(pitch),
		dripZ: roofZ + 1.2,
		hookGap: .4,
		screwInset: 8,
		screwR: 2.25,
		safetyR: 1.7,
		notchW: 14,
		notchH: 10
	};
}
var CAM_PRESETS = [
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
		plateThickness: 9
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
		plateThickness: 9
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
		plateThickness: 10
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
		plateThickness: 12
	}
];
var STYLE_COPY = {
	visor: {
		name: "Visor",
		line: "Roof and drip only. Maximum field of view, still sheds the worst of the rain."
	},
	hood: {
		name: "Hood",
		line: "Roof plus side cheeks that stop at the lens. The default — rain, sun, no vignetting."
	},
	shelter: {
		name: "Shelter",
		line: "Deep sides and a flared mouth. Closest to your old tub, without boxing the lens."
	}
};
function defaultSpec() {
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
		finish: "charcoal"
	};
}
function applyPreset(spec, id) {
	const p = CAM_PRESETS.find((x) => x.id === id);
	if (!p) return {
		...spec,
		preset: "custom"
	};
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
		plateThickness: p.plateThickness
	};
}
function applyStyle(spec, style) {
	if (style === "visor") return {
		...spec,
		style,
		visorOverhang: 36,
		pitch: 12,
		roofRise: 14,
		sideInset: spec.camDepth + spec.plateThickness - 14,
		flare: 0
	};
	if (style === "shelter") return {
		...spec,
		style,
		visorOverhang: 26,
		pitch: 16,
		roofRise: 18,
		sideInset: 0,
		flare: 14
	};
	return {
		...spec,
		style: "hood",
		visorOverhang: 32,
		pitch: 14,
		roofRise: 16,
		sideInset: 8,
		flare: 0
	};
}
var FINISH = {
	charcoal: {
		name: "Charcoal",
		hex: "#2a2c2e",
		print: "Black or dark gray PETG. Best for night vision — no IR bounce."
	},
	slate: {
		name: "Slate",
		hex: "#5c6166",
		print: "Gray PETG. Cooler in Texas sun than black, still IR-safe."
	},
	bone: {
		name: "Bone",
		hex: "#d9d1c3",
		print: "Light PETG. Cooler on a west wall — paint the interior matte black."
	},
	brick: {
		name: "Brick",
		hex: "#8d5a42",
		print: "Brown PETG to sit quietly on tan masonry."
	}
};
var A1 = {
	name: "Bambu Lab A1",
	bed: 256,
	maxZ: 256,
	nozzle: .4
};
var useCowlStore = create()((set) => ({
	spec: defaultSpec(),
	tab: "design",
	view: "solid",
	exploded: false,
	showFov: true,
	showCamera: true,
	intro: true,
	setSpec: (patch) => set((s) => ({ spec: {
		...s.spec,
		...patch
	} })),
	setPreset: (id) => set((s) => ({ spec: applyPreset(s.spec, id) })),
	setStyle: (style) => set((s) => ({ spec: applyStyle(s.spec, style) })),
	setBuild: (build) => set((s) => ({ spec: {
		...s.spec,
		build
	} })),
	setFinish: (finish) => set((s) => ({ spec: {
		...s.spec,
		finish
	} })),
	setTab: (tab) => set({ tab }),
	setView: (view) => set({ view }),
	setExploded: (exploded) => set({ exploded }),
	setShowFov: (showFov) => set({ showFov }),
	setShowCamera: (showCamera) => set({ showCamera }),
	dismissIntro: () => set({ intro: false }),
	reset: () => set({ spec: defaultSpec() })
}));
var DEG = Math.PI / 180;
function analyzeFov(spec) {
	const L = layout(spec);
	const halfH = spec.fovH / 2 * DEG;
	const halfV = spec.fovV / 2 * DEG;
	const pastLens = Math.max(.5, L.roofZ - L.lensZ);
	const visorClear = L.roofYFront - L.roofThickV - (L.lensY + Math.tan(halfV) * pastLens);
	const sidePast = Math.max(.5, L.sideZ - L.lensZ);
	const halfWidth = L.outerW / 2 - spec.wall - spec.flare;
	const fovHalfAtSide = Math.tan(halfH) * sidePast;
	const sideClear = spec.style === "visor" ? 40 : halfWidth + spec.flare - fovHalfAtSide;
	let status = "clear";
	let note = "The hood stays out of the advertised field of view.";
	if (visorClear < 2 || sideClear < 2) {
		status = "blocked";
		note = visorClear < 2 ? "The visor drops into the vertical view. Raise the roof or flatten the pitch." : "The side cheeks clip the horizontal view. Shorten the sides or add flare.";
	} else if (visorClear < 8 || sideClear < 8) {
		status = "tight";
		note = "Clear, but only just. A little extra rise or less overhang would breathe.";
	}
	return {
		visorClear,
		sideClear,
		status,
		note
	};
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function downloadBlob(blob, filename) {
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = filename;
	a.rel = "noopener";
	document.body.appendChild(a);
	a.click();
	a.remove();
	window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
function mm(n, digits = 1) {
	return `${n.toFixed(digits)} mm`;
}
var badgeVariants = cva("inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide", {
	variants: { variant: {
		default: "bg-surface text-muted border border-border",
		clear: "bg-ok/15 text-ok border border-ok/30",
		tight: "bg-warn/15 text-warn border border-warn/30",
		blocked: "bg-danger/15 text-danger border border-danger/30"
	} },
	defaultVariants: { variant: "default" }
});
function Badge({ className, variant, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn(badgeVariants({ variant }), className),
		...props
	});
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[background-color,color,opacity,transform,box-shadow] duration-[var(--motion-quick)] ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40 active:not-disabled:scale-[0.96] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:bg-primary/90",
			secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
			outline: "border border-border bg-transparent text-foreground hover:bg-surface",
			ghost: "text-muted hover:bg-surface hover:text-foreground",
			accent: "bg-accent text-accent-foreground hover:bg-accent/90"
		},
		size: {
			default: "h-11 rounded-[var(--radius-sm)] px-4 text-sm",
			sm: "h-9 rounded-[var(--radius-xs)] px-3 text-xs",
			lg: "h-12 rounded-[var(--radius-md)] px-5 text-sm",
			icon: "size-11 rounded-[var(--radius-sm)]"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		ref,
		...props
	});
});
Button.displayName = "Button";
var Separator = import_react.forwardRef(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {
	ref,
	decorative,
	orientation,
	className: cn("shrink-0 bg-border", orientation === "horizontal" ? "h-px w-full" : "h-full w-px", className),
	...props
}));
Separator.displayName = Root.displayName;
var Slider = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Slider$1, {
	ref,
	className: cn("relative flex w-full touch-none select-none items-center", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderTrack, {
		className: "relative h-1 w-full grow overflow-hidden rounded-full bg-border",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderRange, { className: "absolute h-full bg-primary" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderThumb, { className: "block size-4 rounded-full border border-border-strong bg-primary shadow-sm transition-transform duration-[var(--motion-micro)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none" })]
}));
Slider.displayName = Slider$1.displayName;
var Switch = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
	className: cn("peer inline-flex h-6 w-10 shrink-0 cursor-pointer items-center rounded-full border border-border transition-colors duration-[var(--motion-quick)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:bg-primary data-[state=unchecked]:bg-surface", className),
	...props,
	ref,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: "pointer-events-none block size-4 rounded-full bg-foreground shadow-sm transition-transform duration-[var(--motion-quick)] data-[state=checked]:translate-x-[18px] data-[state=unchecked]:translate-x-[3px]" })
}));
Switch.displayName = Switch$1.displayName;
function Controls() {
	const spec = useCowlStore((s) => s.spec);
	const setPreset = useCowlStore((s) => s.setPreset);
	const setStyle = useCowlStore((s) => s.setStyle);
	const setBuild = useCowlStore((s) => s.setBuild);
	const setFinish = useCowlStore((s) => s.setFinish);
	const setSpec = useCowlStore((s) => s.setSpec);
	const reset = useCowlStore((s) => s.reset);
	const fov = analyzeFov(spec);
	const L = layout(spec);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, { children: "Camera" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 grid grid-cols-2 gap-2",
					children: CAM_PRESETS.map((p) => {
						const on = spec.preset === p.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setPreset(p.id),
							className: `rounded-[var(--radius-md)] border px-3 py-2.5 text-left transition-[border-color,background-color] duration-[var(--motion-quick)] ${on ? "border-primary bg-surface text-foreground" : "border-border bg-transparent text-muted hover:border-border-strong hover:text-foreground"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm font-medium",
								children: p.name
							}), p.aka ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-0.5 text-[11px] text-subtle",
								children: p.aka
							}) : null]
						}, p.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-pretty text-xs leading-relaxed text-muted",
					children: CAM_PRESETS.find((p) => p.id === spec.preset)?.blurb ?? "Custom plate. Measure the black mount with a ruler and match width and height below."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, { children: "Cowl" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 grid grid-cols-3 gap-2",
					children: Object.keys(STYLE_COPY).map((id) => {
						const on = spec.style === id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setStyle(id),
							className: `rounded-[var(--radius-md)] border px-2 py-2.5 text-center transition-[border-color,background-color] duration-[var(--motion-quick)] ${on ? "border-primary bg-surface text-foreground" : "border-border bg-transparent text-muted hover:border-border-strong hover:text-foreground"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-sm font-medium",
								children: STYLE_COPY[id].name
							})
						}, id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-pretty text-xs leading-relaxed text-muted",
					children: STYLE_COPY[spec.style].line
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "rounded-[var(--radius-md)] border border-border bg-surface px-3 py-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-sm font-medium",
						children: "Field of view"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-pretty text-xs leading-relaxed text-muted",
						children: fov.note
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: fov.status,
						children: fov.status === "clear" ? "Clear" : fov.status === "tight" ? "Tight" : "Blocked"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, { children: "Tune" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Param, {
						label: "Visor overhang",
						value: spec.visorOverhang,
						min: 12,
						max: 56,
						onChange: (v) => setSpec({ visorOverhang: v })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Param, {
						label: "Roof pitch",
						value: spec.pitch,
						min: 6,
						max: 28,
						step: 1,
						unit: "°",
						onChange: (v) => setSpec({ pitch: v })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Param, {
						label: "Roof rise",
						value: spec.roofRise,
						min: 4,
						max: 32,
						onChange: (v) => setSpec({ roofRise: v })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Param, {
						label: "Side inset",
						value: spec.sideInset,
						min: 0,
						max: 36,
						onChange: (v) => setSpec({ sideInset: v }),
						hint: "How far the cheeks stop short of the lens."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Param, {
						label: "Wall thickness",
						value: spec.wall,
						min: 1.6,
						max: 3.6,
						step: .2,
						onChange: (v) => setSpec({ wall: v })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Param, {
						label: "Flange",
						value: spec.flange,
						min: 14,
						max: 28,
						onChange: (v) => setSpec({ flange: v }),
						hint: "Masonry screw margin around the Ring plate."
					}),
					spec.style === "shelter" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Param, {
						label: "Mouth flare",
						value: spec.flare,
						min: 0,
						max: 28,
						onChange: (v) => setSpec({ flare: v })
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, { children: "Your plate" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-pretty text-xs leading-relaxed text-muted",
						children: "The frame is a picture-frame around the black mount. Measure that plate if you can — two minutes with a ruler — and the window will nest around the screws you already drilled."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Param, {
						label: "Plate width",
						value: spec.plateWidth,
						min: 48,
						max: 110,
						onChange: (v) => setSpec({
							plateWidth: v,
							preset: "custom"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Param, {
						label: "Plate height",
						value: spec.plateHeight,
						min: 80,
						max: 180,
						onChange: (v) => setSpec({
							plateHeight: v,
							preset: "custom"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, { children: "Build" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setBuild("two-piece"),
							className: `rounded-[var(--radius-md)] border px-3 py-2.5 text-left text-sm transition-[border-color,background-color] duration-[var(--motion-quick)] ${spec.build === "two-piece" ? "border-primary bg-surface" : "border-border text-muted hover:text-foreground"}`,
							children: ["Two-piece", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-0.5 text-[11px] text-subtle",
								children: "Lift the canopy to swap the battery."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setBuild("single"),
							className: `rounded-[var(--radius-md)] border px-3 py-2.5 text-left text-sm transition-[border-color,background-color] duration-[var(--motion-quick)] ${spec.build === "single" ? "border-primary bg-surface" : "border-border text-muted hover:text-foreground"}`,
							children: ["Single", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-0.5 text-[11px] text-subtle",
								children: "One STL. Same geometry, fused."
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
						label: "Cable notch",
						checked: spec.cableNotch,
						onChange: (v) => setSpec({ cableNotch: v })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
						label: "Drain lips",
						checked: spec.drainSlots,
						onChange: (v) => setSpec({ drainSlots: v })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
						label: "Safety screw tabs",
						checked: spec.safetyScrews,
						onChange: (v) => setSpec({ safetyScrews: v })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, { children: "Finish" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 flex gap-2",
					children: Object.keys(FINISH).map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": FINISH[id].name,
						onClick: () => setFinish(id),
						className: `size-8 rounded-full border-2 transition-[transform,border-color] duration-[var(--motion-quick)] ${spec.finish === id ? "border-primary scale-105" : "border-transparent hover:border-border-strong"}`,
						style: { background: FINISH[id].hex }
					}, id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-pretty text-xs leading-relaxed text-muted",
					children: FINISH[spec.finish].print
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-[var(--radius-md)] border border-border px-3 py-3 font-mono text-[11px] leading-relaxed text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						"Window ",
						mm(L.winW, 0),
						" × ",
						mm(L.winH, 0)
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						"Frame ",
						mm(L.outerW, 0),
						" × ",
						mm(L.outerH, 0)
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Visor to wall ", mm(L.dripZ, 0)] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				size: "sm",
				onClick: reset,
				children: "Reset to Outdoor Cam hood"
			})
		]
	});
}
function SectionLabel({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
		className: "font-mono text-[11px] uppercase tracking-[0.16em] text-subtle",
		children
	});
}
function Param({ label, value, min, max, step = 1, unit = "mm", hint, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-1.5 flex items-baseline justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				className: "text-sm",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "font-mono text-xs tabular-nums text-muted",
				children: [value.toFixed(step < 1 ? 1 : 0), unit]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
			min,
			max,
			step,
			value: [value],
			onValueChange: (v) => onChange(v[0] ?? value)
		}),
		hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-[11px] leading-relaxed text-subtle",
			children: hint
		}) : null
	] });
}
function ToggleRow({ label, checked, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex min-h-11 items-center justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
			checked,
			onCheckedChange: onChange
		})]
	});
}
function DownloadBar() {
	const spec = useCowlStore((s) => s.spec);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	async function onDownload() {
		setBusy(true);
		setError(null);
		try {
			const [{ buildCanopyGeometry, buildFrameGeometry, buildSingleGeometry }, { slugFor, stlBlob }] = await Promise.all([import("./geometry-B1T3_txb.mjs").then((n) => n.r), import("./stl-C26c9i8U.mjs")]);
			const slug = slugFor(spec);
			if (spec.build === "single") {
				const geo = buildSingleGeometry(spec);
				downloadBlob(stlBlob(geo), `${slug}-single.stl`);
				geo.dispose();
				return;
			}
			const frame = buildFrameGeometry(spec);
			downloadBlob(stlBlob(frame), `${slug}-frame.stl`);
			frame.dispose();
			await new Promise((r) => window.setTimeout(r, 400));
			const canopy = buildCanopyGeometry(spec);
			downloadBlob(stlBlob(canopy), `${slug}-canopy.stl`);
			canopy.dispose();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not write STL");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border-t border-border bg-elevated/95 px-4 py-3 backdrop-blur-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			className: "w-full",
			size: "lg",
			onClick: () => void onDownload(),
			disabled: busy,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), busy ? "Writing STL…" : spec.build === "single" ? "Download STL" : "Download frame + canopy"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-center text-[11px] leading-relaxed text-subtle",
			children: error ?? "Binary STL, millimetres. Drop into Bambu Studio."
		})]
	});
}
function InstallPanel() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-xl tracking-tight",
				children: "On the brick"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-pretty text-sm leading-relaxed text-muted",
				children: "The frame goes around the Ring plate you already have. You do not pull those four screws unless you want to. Prefer mortar joints over drilling face brick."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "space-y-4",
				children: STEPS.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-border font-mono text-[11px] text-muted",
						children: i + 1
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-sm font-medium",
						children: s.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-pretty text-sm leading-relaxed text-muted",
						children: s.body
					})] })]
				}, s.title))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-[var(--radius-md)] border border-border bg-surface px-3 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "text-sm font-medium",
					children: "Hardware"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-2 space-y-1 text-sm text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "4 × masonry screws, #8 × 1¼ in, with 6 mm wall anchors" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Optional: 2 × M3 × 8 mm for the safety tabs" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Phillips driver, 6 mm masonry bit, spirit level" })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-pretty text-sm leading-relaxed text-muted",
				children: "The hanging canopy is why this is a cowl and not a box. Rain sheds forward. The bottom is open so water cannot pool and so the infrared LEDs do not bounce off a plastic floor the way they did on that cracked tub."
			})
		]
	});
}
var STEPS = [
	{
		title: "Take the camera off the plate",
		body: "Slide it up and off, the way the sticker on the mount shows. Leave the black plate on the wall."
	},
	{
		title: "Offer the frame around the plate",
		body: "The window should clear the plate by a couple of millimetres. Level it. Mark the four flange holes — mortar joints if you can."
	},
	{
		title: "Drill, anchor, screw",
		body: "6 mm bit, plastic anchors, then the masonry screws through the frame. Snug, not cranked — PETG will cold-flow if you crush it."
	},
	{
		title: "Put the camera back",
		body: "Slide it onto the Ring plate until it clicks. Confirm the live view is still the view you want."
	},
	{
		title: "Hang the canopy",
		body: "Drop the J-hook onto the top rail. It should sit under its own weight. Optional: one M3 screw per safety tab for Texas wind."
	},
	{
		title: "Battery swaps later",
		body: "Lift the canopy straight up, swap, hang it back. No unscrewing, no wrestling a storage tub."
	}
];
var PETG = 1.27;
function part(name, w, h, d, volumeCm3, orientation) {
	return {
		name,
		w,
		d,
		h,
		volumeCm3,
		grams: volumeCm3 * PETG,
		fitsA1: [
			w,
			h,
			d
		].every((x) => x <= A1.bed + .4),
		orientation
	};
}
function analyzePrint(spec) {
	const L = layout(spec);
	const frameW = L.outerW;
	const frameH = L.outerH;
	const frameD = L.railZ1 + 2;
	const frameVol = ((frameW * frameH - L.winW * L.winH) * L.frameT + L.railW * L.railH * L.railDepth) / 1e3;
	const canopyW = L.outerW + spec.flare * 2;
	const canopyH = L.roofYBack - L.yBottom + spec.drip;
	const canopyD = L.dripZ;
	const canopyVol = (2 * (canopyH * L.sideZ) + canopyW * Math.hypot(L.roofZ, L.roofYBack - L.roofYFront)) * spec.wall / 1e3;
	const frame = part("Frame", frameW, frameH, frameD, Math.max(frameVol, 8), "Back flat on the bed. No supports.");
	const canopy = part("Canopy", canopyW, canopyH, canopyD, Math.max(canopyVol, 12), "Hook / back down. Tree supports, build plate only.");
	const grams = frame.grams + canopy.grams;
	const minutes = Math.round(12 + grams * 1.7);
	return {
		frame,
		canopy,
		combined: part("Both", Math.max(frame.w, canopy.w), Math.max(frame.h, canopy.h), Math.max(frame.d, canopy.d), frame.volumeCm3 + canopy.volumeCm3, "Two objects on one plate, or print separately."),
		fitsA1: frame.fitsA1 && canopy.fitsA1,
		grams,
		minutes
	};
}
var BAMBU_RECIPE = {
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
		"A light coat of outdoor UV clear (Spar urethane or similar) after a 24 h dry adds years."
	]
};
function PrintPanel() {
	const spec = useCowlStore((s) => s.spec);
	const report = (0, import_react.useMemo)(() => analyzePrint(spec), [spec]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-xl tracking-tight",
				children: "Bambu A1 recipe"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-pretty text-sm leading-relaxed text-muted",
				children: "Two parts. The frame prints flat with no supports. The canopy wants tree supports on the build plate only — one toggle in Bambu Studio."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						k: "Filament",
						v: `${report.grams.toFixed(0)} g`,
						sub: "PETG, modeled volume"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						k: "Time",
						v: `~${Math.round(report.minutes / 60)} h ${report.minutes % 60} m`,
						sub: "0.20 mm, 3 walls"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						k: "A1 bed",
						v: report.fitsA1 ? "Fits" : "Too big",
						sub: `${A1.bed} × ${A1.bed} × ${A1.maxZ} mm`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						k: "Finish",
						v: FINISH[spec.finish].name,
						sub: "Night vision prefers dark"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
				variant: report.fitsA1 ? "clear" : "blocked",
				children: report.fitsA1 ? "Both parts fit the A1 in one orientation" : "A dimension exceeds 256 mm — shrink flange or visor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartCard, {
					title: "Frame",
					line: report.frame.orientation,
					w: report.frame.w,
					d: report.frame.d,
					h: report.frame.h,
					g: report.frame.grams
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartCard, {
					title: "Canopy",
					line: report.canopy.orientation,
					w: report.canopy.w,
					d: report.canopy.d,
					h: report.canopy.h,
					g: report.canopy.grams
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
				className: "font-mono text-[11px] uppercase tracking-[0.16em] text-subtle",
				children: "Bambu Studio"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "mt-3 space-y-2 text-sm",
				children: rows.map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-muted",
						children: k
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "text-right text-foreground",
						children: v
					})]
				}, k))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
				className: "font-mono text-[11px] uppercase tracking-[0.16em] text-subtle",
				children: "Why PETG"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 space-y-2 text-pretty text-sm leading-relaxed text-muted",
				children: BAMBU_RECIPE.notes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: n }, n))
			})] })
		]
	});
}
var rows = [
	["Printer", BAMBU_RECIPE.printer],
	["Nozzle", BAMBU_RECIPE.nozzle],
	["Layer", BAMBU_RECIPE.layer],
	["Filament", BAMBU_RECIPE.filament],
	["Nozzle / bed", `${BAMBU_RECIPE.nozzleTemp} / ${BAMBU_RECIPE.bedTemp}`],
	["Walls", String(BAMBU_RECIPE.walls)],
	["Infill", BAMBU_RECIPE.infill],
	["Supports", BAMBU_RECIPE.supports],
	["Cooling", BAMBU_RECIPE.cooling]
];
function Stat({ k, v, sub }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-[var(--radius-md)] border border-border bg-surface px-3 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-mono text-[10px] uppercase tracking-[0.14em] text-subtle",
				children: k
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-1 font-display text-lg tracking-tight",
				children: v
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-[11px] text-muted",
				children: sub
			})
		]
	});
}
function PartCard({ title, line, w, d, h, g }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-[var(--radius-md)] border border-border px-3 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
					className: "text-sm font-medium",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-mono text-xs tabular-nums text-muted",
					children: [g.toFixed(0), " g"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs leading-relaxed text-muted",
				children: line
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 font-mono text-[11px] text-subtle",
				children: [
					mm(w, 0),
					" × ",
					mm(h, 0),
					" × ",
					mm(d, 0)
				]
			})
		]
	});
}
function Stage() {
	const [Canvas, setCanvas] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let alive = true;
		import("./stage-canvas-DVK12Rb8.mjs").then((m) => {
			if (alive) setCanvas(() => m.StageCanvas);
		});
		return () => {
			alive = false;
		};
	}, []);
	if (!Canvas) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex h-full min-h-[280px] items-center justify-center bg-stage",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-mono text-xs uppercase tracking-[0.18em] text-muted",
			children: "Loading stage"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-full min-h-[280px] bg-stage",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Canvas, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pointer-events-none absolute bottom-3 left-3 hidden font-mono text-[10px] uppercase tracking-[0.16em] text-muted/80 sm:block",
			children: "Drag to orbit"
		})]
	});
}
var TABS = [
	{
		id: "design",
		label: "Design"
	},
	{
		id: "print",
		label: "Print"
	},
	{
		id: "install",
		label: "Install"
	}
];
function Studio() {
	const tab = useCowlStore((s) => s.tab);
	const setTab = useCowlStore((s) => s.setTab);
	const intro = useCowlStore((s) => s.intro);
	const dismissIntro = useCowlStore((s) => s.dismissIntro);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh flex-col bg-bg text-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-h-0 flex-1 flex-col lg:flex-row",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative h-[46vh] min-h-[300px] lg:h-auto lg:min-h-0 lg:flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stage, {}),
					intro ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StageHud, {}),
					intro ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Intro, { onDismiss: dismissIntro }) : null
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "flex w-full flex-col border-t border-border bg-elevated lg:h-[calc(100dvh-3.5rem)] lg:w-[380px] lg:border-l lg:border-t-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "flex gap-1 border-b border-border px-3 py-2",
						children: TABS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setTab(t.id),
							className: cn("h-10 flex-1 rounded-[var(--radius-sm)] text-sm font-medium transition-[background-color,color] duration-[var(--motion-quick)]", tab === t.id ? "bg-surface text-foreground" : "text-muted hover:text-foreground"),
							children: t.label
						}, t.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-h-0 flex-1 overflow-y-auto px-4 py-4",
						children: [
							tab === "design" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Controls, {}) : null,
							tab === "print" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrintPanel, {}) : null,
							tab === "install" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstallPanel, {}) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DownloadBar, {})
				]
			})]
		})]
	});
}
function TopBar() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "flex h-14 items-center justify-between border-b border-border bg-elevated px-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CowlMark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-display text-lg leading-none tracking-tight",
				children: "Cowl"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-mono text-[10px] uppercase tracking-[0.16em] text-subtle",
				children: "Weather hood"
			})] })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "hidden max-w-sm text-right text-xs leading-relaxed text-muted md:block",
			children: "A printable cowl for the Ring on your brick wall."
		})]
	});
}
function CowlMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		width: "28",
		height: "28",
		viewBox: "0 0 32 32",
		fill: "none",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				width: "32",
				height: "32",
				rx: "8",
				className: "fill-surface"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M6 20 V12 L16 6 L26 12 V20",
				className: "stroke-primary",
				strokeWidth: "1.6",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "13",
				y: "14",
				width: "6",
				height: "8",
				rx: "1",
				className: "fill-muted"
			})
		]
	});
}
function StageHud() {
	const view = useCowlStore((s) => s.view);
	const setView = useCowlStore((s) => s.setView);
	const exploded = useCowlStore((s) => s.exploded);
	const setExploded = useCowlStore((s) => s.setExploded);
	const showFov = useCowlStore((s) => s.showFov);
	const setShowFov = useCowlStore((s) => s.setShowFov);
	const showCamera = useCowlStore((s) => s.showCamera);
	const setShowCamera = useCowlStore((s) => s.setShowCamera);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none absolute right-3 top-3 z-10 flex flex-col items-end gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-auto flex overflow-hidden rounded-[var(--radius-sm)] border border-border bg-elevated/90 backdrop-blur-sm",
				children: [
					{
						id: "solid",
						icon: Sun,
						label: "Solid"
					},
					{
						id: "ghost",
						icon: Ghost,
						label: "Ghost"
					},
					{
						id: "cutaway",
						icon: Scissors,
						label: "Cut"
					}
				].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": v.label,
					onClick: () => setView(v.id),
					className: cn("flex size-10 items-center justify-center text-muted transition-colors duration-[var(--motion-quick)]", view === v.id && "bg-surface text-foreground"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(v.icon, { className: "size-4" })
				}, v.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "pointer-events-auto flex h-10 items-center gap-2 rounded-[var(--radius-sm)] border border-border bg-elevated/90 px-3 text-xs backdrop-blur-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "size-3.5 text-muted" }),
					"Explode",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
						checked: exploded,
						onCheckedChange: setExploded
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "pointer-events-auto flex h-10 items-center gap-2 rounded-[var(--radius-sm)] border border-border bg-elevated/90 px-3 text-xs backdrop-blur-sm",
				children: ["FOV", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
					checked: showFov,
					onCheckedChange: setShowFov
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "pointer-events-auto hidden h-10 items-center gap-2 rounded-[var(--radius-sm)] border border-border bg-elevated/90 px-3 text-xs backdrop-blur-sm sm:flex",
				children: ["Camera", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
					checked: showCamera,
					onCheckedChange: setShowCamera
				})]
			})
		]
	});
}
function Intro({ onDismiss }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute bottom-3 left-3 right-3 z-20 max-w-md lg:right-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-[var(--radius-lg)] border border-border bg-elevated/95 p-4 shadow-xl backdrop-blur-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[11px] uppercase tracking-[0.16em] text-subtle",
					children: "Not a box. A cowl."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 font-display text-xl tracking-tight text-balance",
					children: "Hang a weather hood over the plate you already screwed in."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-pretty text-sm leading-relaxed text-muted",
					children: "Two PETG parts for the A1. Open bottom, so rain does not pool and night vision does not bounce."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-4 w-full min-h-11",
					onClick: onDismiss,
					children: "Tune it"
				})
			]
		})
	});
}
var routes_exports = /* @__PURE__ */ __exportAll({ component: () => Home });
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Studio, {});
}
//#endregion
export { __exportAll as a, layout as i, useCowlStore as n, FINISH as r, routes_exports as t };
