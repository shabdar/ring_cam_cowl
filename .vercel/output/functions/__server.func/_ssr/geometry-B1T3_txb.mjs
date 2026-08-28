import { g as Path, l as ExtrudeGeometry, s as BufferGeometry, u as Float32BufferAttribute, v as Shape, y as Vector3 } from "../_libs/@react-three/drei+[...].mjs";
import { a as __exportAll, i as layout } from "./routes-_3zjU4mR.mjs";
import { n as mergeGeometries } from "../_libs/three.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/geometry-B1T3_txb.js
var geometry_exports = /* @__PURE__ */ __exportAll({
	buildCanopyGeometry: () => buildCanopyGeometry,
	buildFrameGeometry: () => buildFrameGeometry,
	buildSingleGeometry: () => buildSingleGeometry,
	geometryBounds: () => geometryBounds,
	meshVolumeCm3: () => meshVolumeCm3
});
function appendQuad(positions, normals, a, b, c, d) {
	addTri(positions, normals, a, b, c);
	addTri(positions, normals, a, c, d);
}
function addTri(positions, normals, a, b, c) {
	const n = new Vector3().subVectors(b, a).cross(new Vector3().subVectors(c, a)).normalize();
	for (const p of [
		a,
		b,
		c
	]) {
		positions.push(p.x, p.y, p.z);
		normals.push(n.x, n.y, n.z);
	}
}
function hexFrom(c) {
	const v = c.map(([x, y, z]) => new Vector3(x, y, z));
	const quads = [
		[
			0,
			3,
			2,
			1
		],
		[
			4,
			5,
			6,
			7
		],
		[
			0,
			4,
			7,
			3
		],
		[
			1,
			2,
			6,
			5
		],
		[
			0,
			1,
			5,
			4
		],
		[
			3,
			7,
			6,
			2
		]
	];
	const positions = [];
	const normals = [];
	for (const [ia, ib, ic, id] of quads) appendQuad(positions, normals, v[ia], v[ib], v[ic], v[id]);
	const g = new BufferGeometry();
	g.setAttribute("position", new Float32BufferAttribute(positions, 3));
	g.setAttribute("normal", new Float32BufferAttribute(normals, 3));
	return g;
}
function solid(x0, y0, z0, x1, y1, z1) {
	return hexFrom([
		[
			x0,
			y0,
			z0
		],
		[
			x1,
			y0,
			z0
		],
		[
			x1,
			y1,
			z0
		],
		[
			x0,
			y1,
			z0
		],
		[
			x0,
			y0,
			z1
		],
		[
			x1,
			y0,
			z1
		],
		[
			x1,
			y1,
			z1
		],
		[
			x0,
			y1,
			z1
		]
	]);
}
function circleHole(cx, cy, r) {
	const p = new Path();
	p.absarc(cx, cy, r, 0, Math.PI * 2, true);
	return p;
}
function merge(parts) {
	const list = parts.filter(Boolean).map((g) => {
		g.deleteAttribute("uv");
		return g.index ? g.toNonIndexed() : g;
	});
	const merged = mergeGeometries(list, false);
	list.forEach((g) => g.dispose());
	if (!merged) return new BufferGeometry();
	merged.computeVertexNormals();
	return merged;
}
function buildFrameGeometry(spec) {
	const L = layout(spec);
	const ox = L.outerW / 2;
	const oy = L.outerH / 2;
	const hx = L.winW / 2;
	const hy = L.winH / 2;
	const outer = new Shape();
	const rr = 7;
	if (spec.cableNotch) notchedRect(outer, -ox, -oy, L.outerW, L.outerH, rr, L.notchW, L.notchH);
	else roundedRect(outer, -ox, -oy, L.outerW, L.outerH, rr);
	const windowHole = new Path();
	roundedRectPath(windowHole, -hx, -hy, L.winW, L.winH, 3);
	outer.holes.push(windowHole);
	for (const [sx, sy] of cornerScrews(L)) outer.holes.push(circleHole(sx, sy, L.screwR));
	const parts = [
		new ExtrudeGeometry(outer, {
			depth: L.frameT,
			bevelEnabled: false,
			curveSegments: 10
		}),
		solid(-L.railW / 2, L.railY0, L.railZ0 - .2, L.railW / 2, L.railY1, L.railZ1),
		solid(-L.railW / 2, L.railY1 - 1.6, L.railZ1, L.railW / 2, L.railY1, L.railZ1 + 1.8)
	];
	if (spec.safetyScrews) {
		const tabW = 10;
		const tabH = 12;
		const tabZ = L.frameT + 4;
		for (const side of [-1, 1]) {
			const x0 = side < 0 ? -ox : ox - tabW;
			const x1 = side < 0 ? -ox + tabW : ox;
			parts.push(solid(x0, L.railY0 - tabH, 0, x1, L.railY0, tabZ));
		}
	}
	return merge(parts);
}
function buildCanopyGeometry(spec) {
	const L = layout(spec);
	const t = spec.wall;
	const ox = L.outerW / 2;
	const flare = spec.style === "visor" ? 0 : spec.flare;
	const zSide = spec.style === "visor" ? Math.min(L.sideZ, L.railZ1 + 18) : L.sideZ;
	const yB = L.yBottom;
	const yRoofBack = L.roofYBack;
	const yRoofFront = L.roofYFront;
	const tv = L.roofThickV;
	const xBackL = -ox;
	const xBackR = ox;
	const xFrontL = -ox - flare;
	const xFrontR = ox + flare;
	const parts = [];
	parts.push(hexFrom([
		[
			xBackL,
			yRoofBack - tv,
			.4
		],
		[
			xBackR,
			yRoofBack - tv,
			.4
		],
		[
			xBackR,
			yRoofBack,
			.4
		],
		[
			xBackL,
			yRoofBack,
			.4
		],
		[
			xFrontL,
			yRoofFront - tv,
			L.roofZ
		],
		[
			xFrontR,
			yRoofFront - tv,
			L.roofZ
		],
		[
			xFrontR,
			yRoofFront,
			L.roofZ
		],
		[
			xFrontL,
			yRoofFront,
			L.roofZ
		]
	]));
	const dripTop = yRoofFront;
	const dripBot = yRoofFront - spec.drip;
	parts.push(hexFrom([
		[
			xFrontL,
			dripBot,
			L.roofZ - 1
		],
		[
			xFrontR,
			dripBot,
			L.roofZ - 1
		],
		[
			xFrontR,
			dripTop,
			L.roofZ - 1
		],
		[
			xFrontL,
			dripTop,
			L.roofZ - 1
		],
		[
			xFrontL,
			dripBot,
			L.dripZ
		],
		[
			xFrontR,
			dripBot,
			L.dripZ
		],
		[
			xFrontR,
			dripTop + .6,
			L.dripZ
		],
		[
			xFrontL,
			dripTop + .6,
			L.dripZ
		]
	]));
	const cheekZ1 = zSide;
	for (const side of [-1, 1]) {
		const xOut0 = side < 0 ? xBackL : xBackR - t;
		const xOut1 = side < 0 ? xBackL + t : xBackR;
		const xOutF0 = side < 0 ? xFrontL : xFrontR - t;
		const xOutF1 = side < 0 ? xFrontL + t : xFrontR;
		const yTopBack = yRoofBack - tv + .4;
		const yTopFront = yRoofFront - tv + .4;
		parts.push(hexFrom([
			[
				xOut0,
				yB,
				L.railZ0
			],
			[
				xOut1,
				yB,
				L.railZ0
			],
			[
				xOut1,
				yTopBack,
				L.railZ0
			],
			[
				xOut0,
				yTopBack,
				L.railZ0
			],
			[
				xOutF0,
				yB,
				cheekZ1
			],
			[
				xOutF1,
				yB,
				cheekZ1
			],
			[
				xOutF1,
				yTopFront,
				cheekZ1
			],
			[
				xOutF0,
				yTopFront,
				cheekZ1
			]
		]));
		if (spec.drainSlots && spec.style !== "visor") {
			const slotZ = (L.railZ1 + cheekZ1) / 2;
			const sw = 3.2;
			parts.push(solid(side < 0 ? xOut0 - .2 : xOut1 - sw, yB, slotZ - 4, side < 0 ? xOut0 + sw : xOut1 + .2, yB + 1.6, slotZ + 4));
		}
	}
	const gap = L.hookGap;
	const hookInnerZ0 = L.railZ0 - 1.2;
	const hookInnerZ1 = L.railZ1 + gap;
	const hookY0 = L.railY0 - 2.2;
	const hookY1 = L.railY1 + 2.4;
	const hookW = L.railW - 2;
	parts.push(solid(-hookW / 2, hookY0, hookInnerZ0, hookW / 2, hookY1, hookInnerZ0 + t + .4));
	parts.push(solid(-hookW / 2, L.railY1 + gap, hookInnerZ0, hookW / 2, hookY1, hookInnerZ1 + t));
	parts.push(solid(-hookW / 2, hookY0 + 1.5, hookInnerZ1, hookW / 2, hookY1, hookInnerZ1 + t));
	for (const side of [-1, 1]) {
		const x0 = side < 0 ? -ox - .2 : ox - t;
		const x1 = side < 0 ? -ox + t : ox + .2;
		parts.push(solid(x0, L.railY0 - 4, .6, x1, L.railY1, L.railZ1 + 1));
	}
	if (spec.safetyScrews) {
		const tabW = 10;
		const tabH = 14;
		for (const side of [-1, 1]) {
			const x0 = side < 0 ? -ox : ox - tabW;
			const x1 = side < 0 ? -ox + tabW : ox;
			parts.push(solid(x0, L.railY0 - tabH, L.railZ1 - 1, x1, L.railY0 + 2, L.railZ1 + 3.2));
		}
	}
	const ribZ = Math.min(36, L.roofZ * .45);
	parts.push(hexFrom([
		[
			-8,
			yRoofBack - tv - 10,
			t
		],
		[
			8,
			yRoofBack - tv - 10,
			t
		],
		[
			8,
			yRoofBack - tv,
			t
		],
		[
			-8,
			yRoofBack - tv,
			t
		],
		[
			-8,
			yRoofBack - tv - 4,
			ribZ
		],
		[
			8,
			yRoofBack - tv - 4,
			ribZ
		],
		[
			8,
			yRoofBack - tv,
			ribZ
		],
		[
			-8,
			yRoofBack - tv,
			ribZ
		]
	]));
	return merge(parts);
}
function buildSingleGeometry(spec) {
	return merge([buildFrameGeometry(spec), buildCanopyGeometry(spec)]);
}
function cornerScrews(L) {
	const ox = L.outerW / 2 - L.screwInset;
	const oy = L.outerH / 2 - L.screwInset;
	return [
		[-ox, -oy],
		[ox, -oy],
		[-ox, oy],
		[ox, oy]
	];
}
function notchedRect(shape, x, y, w, h, r, notchW, notchH) {
	const rr = Math.min(r, w / 2, h / 2);
	const nw = Math.min(notchW, w * .4) / 2;
	const ny = y + notchH;
	shape.moveTo(x + rr, y);
	shape.lineTo(-nw, y);
	shape.lineTo(-nw, ny);
	shape.quadraticCurveTo(-nw, ny + nw * .4, 0, ny + nw * .4);
	shape.quadraticCurveTo(nw, ny + nw * .4, nw, ny);
	shape.lineTo(nw, y);
	shape.lineTo(x + w - rr, y);
	shape.quadraticCurveTo(x + w, y, x + w, y + rr);
	shape.lineTo(x + w, y + h - rr);
	shape.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
	shape.lineTo(x + rr, y + h);
	shape.quadraticCurveTo(x, y + h, x, y + h - rr);
	shape.lineTo(x, y + rr);
	shape.quadraticCurveTo(x, y, x + rr, y);
}
function roundedRect(shape, x, y, w, h, r) {
	const rr = Math.min(r, w / 2, h / 2);
	shape.moveTo(x + rr, y);
	shape.lineTo(x + w - rr, y);
	shape.quadraticCurveTo(x + w, y, x + w, y + rr);
	shape.lineTo(x + w, y + h - rr);
	shape.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
	shape.lineTo(x + rr, y + h);
	shape.quadraticCurveTo(x, y + h, x, y + h - rr);
	shape.lineTo(x, y + rr);
	shape.quadraticCurveTo(x, y, x + rr, y);
}
function roundedRectPath(path, x, y, w, h, r) {
	const rr = Math.min(r, w / 2, h / 2);
	path.moveTo(x + rr, y);
	path.lineTo(x + w - rr, y);
	path.quadraticCurveTo(x + w, y, x + w, y + rr);
	path.lineTo(x + w, y + h - rr);
	path.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
	path.lineTo(x + rr, y + h);
	path.quadraticCurveTo(x, y + h, x, y + h - rr);
	path.lineTo(x, y + rr);
	path.quadraticCurveTo(x, y, x + rr, y);
	path.closePath();
}
function meshVolumeCm3(geometry) {
	const pos = geometry.getAttribute("position");
	if (!pos) return 0;
	let vol = 0;
	const idx = geometry.getIndex();
	const get = (i, out) => {
		out.set(pos.getX(i), pos.getY(i), pos.getZ(i));
		return out;
	};
	const a = new Vector3();
	const b = new Vector3();
	const c = new Vector3();
	if (idx) for (let i = 0; i < idx.count; i += 3) {
		get(idx.getX(i), a);
		get(idx.getX(i + 1), b);
		get(idx.getX(i + 2), c);
		vol += signedTet(a, b, c);
	}
	else for (let i = 0; i < pos.count; i += 3) {
		get(i, a);
		get(i + 1, b);
		get(i + 2, c);
		vol += signedTet(a, b, c);
	}
	return Math.abs(vol) / 1e3;
}
function signedTet(a, b, c) {
	return a.dot(new Vector3().crossVectors(b, c)) / 6;
}
function geometryBounds(geometry) {
	geometry.computeBoundingBox();
	const bb = geometry.boundingBox;
	if (!bb) return {
		w: 0,
		h: 0,
		d: 0
	};
	return {
		w: bb.max.x - bb.min.x,
		h: bb.max.y - bb.min.y,
		d: bb.max.z - bb.min.z
	};
}
//#endregion
export { buildFrameGeometry as n, geometry_exports as r, buildCanopyGeometry as t };
