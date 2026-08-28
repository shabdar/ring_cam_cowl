import { i as __toESM } from "../_runtime.mjs";
import { o as require_jsx_runtime, s as require_react } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { _ as Plane, a as BoxGeometry, c as Color, d as InstancedBufferAttribute, h as Object3D, m as MeshStandardMaterial, n as OrbitControls, r as Canvas, s as BufferGeometry, t as ContactShadows, u as Float32BufferAttribute, y as Vector3 } from "../_libs/@react-three/drei+[...].mjs";
import { i as layout, n as useCowlStore, r as FINISH } from "./routes-_3zjU4mR.mjs";
import { n as buildFrameGeometry, t as buildCanopyGeometry } from "./geometry-B1T3_txb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/stage-canvas-DVK12Rb8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var dummy = new Object3D();
function Scene() {
	const spec = useCowlStore((s) => s.spec);
	const exploded = useCowlStore((s) => s.exploded);
	const showFov = useCowlStore((s) => s.showFov);
	const showCamera = useCowlStore((s) => s.showCamera);
	const view = useCowlStore((s) => s.view);
	const L = layout(spec);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrickWall, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			0,
			0,
			.4
		],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MountPlate, {
				specWidth: spec.plateWidth,
				specHeight: spec.plateHeight,
				specT: spec.plateThickness
			}),
			showCamera && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RingCamera, {
				w: spec.camWidth,
				h: spec.camHeight,
				d: spec.camDepth,
				z0: L.camZ0,
				lensFromTop: spec.lensFromTop
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CowlParts, {
				exploded,
				view,
				finish: spec.finish
			}),
			showFov && showCamera && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FovCone, {
				origin: [
					L.lensX,
					L.lensY,
					L.lensZ
				],
				fovH: spec.fovH,
				fovV: spec.fovV,
				length: 120
			})
		]
	})] });
}
function CowlParts({ exploded, view, finish }) {
	const spec = useCowlStore((s) => s.spec);
	const frameGeo = (0, import_react.useMemo)(() => buildFrameGeometry(spec), [spec]);
	const canopyGeo = (0, import_react.useMemo)(() => buildCanopyGeometry(spec), [spec]);
	const hex = FINISH[finish].hex;
	const opacity = view === "ghost" ? .42 : 1;
	const clip = (0, import_react.useMemo)(() => view === "cutaway" ? [new Plane(new Vector3(-1, 0, 0), 2)] : [], [view]);
	(0, import_react.useLayoutEffect)(() => {
		return () => {
			frameGeo.dispose();
			canopyGeo.dispose();
		};
	}, [frameGeo, canopyGeo]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
		geometry: frameGeo,
		castShadow: true,
		receiveShadow: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
			color: hex,
			roughness: .62,
			metalness: .04,
			transparent: opacity < 1,
			opacity,
			clippingPlanes: clip,
			clipShadows: true
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
		position: [
			0,
			exploded ? 28 : 0,
			exploded ? 10 : 0
		],
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
			geometry: canopyGeo,
			castShadow: true,
			receiveShadow: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: hex,
				roughness: .58,
				metalness: .05,
				transparent: opacity < 1,
				opacity,
				side: 2,
				clippingPlanes: clip,
				clipShadows: true
			})
		})
	})] });
}
function RingCamera({ w, h, d, z0, lensFromTop }) {
	const lensY = h / 2 - lensFromTop;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			0,
			0,
			z0 + d / 2
		],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				castShadow: true,
				receiveShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					w,
					h,
					d
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#e8e4dc",
					roughness: .48,
					metalness: .08
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					0,
					d / 2 - .6
				],
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					w - 4,
					h - 4,
					1.4
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#1a1b1d",
					roughness: .4
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					lensY,
					d / 2 + .4
				],
				rotation: [
					Math.PI / 2,
					0,
					0
				],
				castShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					13.5,
					13.5,
					4,
					40
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#111213",
					roughness: .28,
					metalness: .35
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					lensY,
					d / 2 + 2.2
				],
				rotation: [
					Math.PI / 2,
					0,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					10.5,
					10.5,
					2,
					40
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#0b1c24",
					roughness: .08,
					metalness: .7
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					lensY,
					d / 2 + 2.8
				],
				rotation: [
					Math.PI / 2,
					0,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					4.2,
					4.2,
					1.2,
					28
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#143047",
					roughness: .12,
					metalness: .5
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					-h / 2 + 10,
					d / 2 + .5
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
					1.6,
					16,
					16
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#3dd68c",
					emissive: "#1f8a52",
					emissiveIntensity: .8
				})]
			})
		]
	});
}
function MountPlate({ specWidth, specHeight, specT }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			0,
			0,
			specT / 2
		],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				castShadow: true,
				receiveShadow: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					specWidth,
					specHeight,
					specT
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#1c1d1f",
					roughness: .7
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					specHeight * .12,
					specT / 2 + .2
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					specWidth * .42,
					specHeight * .38,
					1
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#111213",
					roughness: .85
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					specWidth * .22,
					specHeight * .02,
					specT / 2 + .25
				],
				rotation: [
					Math.PI / 2,
					0,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					4.5,
					4.5,
					1.2,
					20
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", { color: "#0e0f10" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					-specHeight * .32,
					specT / 2 + .3
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					22,
					18,
					.6
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#f2f0ea",
					roughness: .9
				})]
			}),
			[-1, 1].flatMap((sx) => [-1, 1].map((sy) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					sx * (specWidth / 2 - 8),
					sy * (specHeight / 2 - 9),
					specT / 2 + .8
				],
				rotation: [
					Math.PI / 2,
					0,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					2.2,
					2.2,
					1.6,
					12
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#c9cdd1",
					metalness: .6,
					roughness: .28
				})]
			}, `${sx}${sy}`)))
		]
	});
}
function FovCone({ origin, fovH, fovV, length }) {
	const geo = (0, import_react.useMemo)(() => {
		const hw = Math.tan(fovH / 2 * Math.PI / 180) * length;
		const hh = Math.tan(fovV / 2 * Math.PI / 180) * length;
		const o = new Vector3(0, 0, 0);
		const corners = [
			new Vector3(-hw, -hh, length),
			new Vector3(hw, -hh, length),
			new Vector3(hw, hh, length),
			new Vector3(-hw, hh, length)
		];
		const positions = [];
		const push = (a, b, c) => {
			positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
		};
		push(o, corners[0], corners[1]);
		push(o, corners[1], corners[2]);
		push(o, corners[2], corners[3]);
		push(o, corners[3], corners[0]);
		const bg = new BufferGeometry();
		bg.setAttribute("position", new Float32BufferAttribute(positions, 3));
		bg.computeVertexNormals();
		return bg;
	}, [
		fovH,
		fovV,
		length
	]);
	(0, import_react.useLayoutEffect)(() => () => geo.dispose(), [geo]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
		position: origin,
		geometry: geo,
		renderOrder: 2,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
			color: "#6b8f7a",
			transparent: true,
			opacity: .09,
			depthWrite: false,
			side: 2,
			emissive: "#6b8f7a",
			emissiveIntensity: .15
		})
	});
}
function BrickWall() {
	const meshRef = (0, import_react.useRef)(null);
	const cols = 14;
	const rows = 16;
	const brickW = 203;
	const brickH = 57;
	const mortar = 10;
	const count = 224;
	const material = (0, import_react.useMemo)(() => new MeshStandardMaterial({
		color: "#c4b39a",
		roughness: .92,
		metalness: .02
	}), []);
	const geometry = (0, import_react.useMemo)(() => new BoxGeometry(202, 56, 18), []);
	const colorAttr = (0, import_react.useMemo)(() => {
		const arr = /* @__PURE__ */ new Float32Array(672);
		const palette = [
			"#cbb89a",
			"#b9a486",
			"#d2c1a4",
			"#a89274",
			"#c4ae90"
		];
		const c = new Color();
		for (let i = 0; i < count; i++) {
			c.set(palette[i % palette.length]);
			arr[i * 3] = c.r;
			arr[i * 3 + 1] = c.g;
			arr[i * 3 + 2] = c.b;
		}
		return new InstancedBufferAttribute(arr, 3);
	}, [count]);
	(0, import_react.useLayoutEffect)(() => {
		const mesh = meshRef.current;
		if (!mesh) return;
		mesh.instanceColor = colorAttr;
		let i = 0;
		for (let r = 0; r < rows; r++) {
			const stagger = r % 2 === 0 ? 0 : brickW / 2;
			for (let c = 0; c < cols; c++) {
				const x = (c - cols / 2) * 213 + stagger;
				const y = (r - rows / 2) * 67 + 10;
				dummy.position.set(x, y, -9);
				dummy.rotation.set(0, 0, 0);
				dummy.updateMatrix();
				mesh.setMatrixAt(i, dummy.matrix);
				i++;
			}
		}
		mesh.instanceMatrix.needsUpdate = true;
		if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
	}, [
		cols,
		rows,
		brickW,
		brickH,
		mortar,
		colorAttr
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		position: [
			0,
			0,
			-19
		],
		receiveShadow: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
			3062,
			1112,
			8
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
			color: "#9a9386",
			roughness: 1
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("instancedMesh", {
		ref: meshRef,
		args: [
			geometry,
			material,
			count
		],
		castShadow: true,
		receiveShadow: true
	})] });
}
function StageCanvas() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Canvas, {
		shadows: true,
		dpr: [1, 2],
		gl: {
			antialias: true,
			alpha: false
		},
		camera: {
			position: [
				145,
				55,
				230
			],
			fov: 32,
			near: 1,
			far: 2400
		},
		onCreated: ({ gl }) => {
			gl.setClearColor("#1a1815", 1);
			gl.localClippingEnabled = true;
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("fog", {
				attach: "fog",
				args: [
					"#1a1815",
					420,
					900
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hemisphereLight", { args: [
				"#e8ddd0",
				"#2a241c",
				.72
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ambientLight", { intensity: .28 }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
				castShadow: true,
				position: [
					120,
					180,
					90
				],
				intensity: 1.35,
				color: "#f2e6d4",
				"shadow-mapSize": [1024, 1024],
				"shadow-camera-near": 10,
				"shadow-camera-far": 600,
				"shadow-camera-left": -180,
				"shadow-camera-right": 180,
				"shadow-camera-top": 180,
				"shadow-camera-bottom": -180
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
				position: [
					-90,
					40,
					80
				],
				intensity: .25,
				color: "#9aa7b0"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scene, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactShadows, {
				position: [
					0,
					-118,
					40
				],
				opacity: .32,
				scale: 360,
				blur: 2.4,
				far: 90,
				color: "#1a1410"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrbitControls, {
				makeDefault: true,
				target: [
					0,
					8,
					42
				],
				minDistance: 90,
				maxDistance: 480,
				maxPolarAngle: Math.PI * .49,
				minPolarAngle: .18,
				enablePan: false
			})
		]
	});
}
//#endregion
export { StageCanvas };
