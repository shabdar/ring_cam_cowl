import {
  BufferGeometry,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Path,
  Shape,
  Vector3,
} from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { layout } from "./layout";
import type { CowlSpec } from "./types";

function appendQuad(
  positions: number[],
  normals: number[],
  a: Vector3,
  b: Vector3,
  c: Vector3,
  d: Vector3,
) {
  addTri(positions, normals, a, b, c);
  addTri(positions, normals, a, c, d);
}

function addTri(
  positions: number[],
  normals: number[],
  a: Vector3,
  b: Vector3,
  c: Vector3,
) {
  const n = new Vector3()
    .subVectors(b, a)
    .cross(new Vector3().subVectors(c, a))
    .normalize();
  for (const p of [a, b, c]) {
    positions.push(p.x, p.y, p.z);
    normals.push(n.x, n.y, n.z);
  }
}

function hexFrom(c: [number, number, number][]): BufferGeometry {
  const v = c.map(([x, y, z]) => new Vector3(x, y, z));
  const quads: [number, number, number, number][] = [
    [0, 3, 2, 1],
    [4, 5, 6, 7],
    [0, 4, 7, 3],
    [1, 2, 6, 5],
    [0, 1, 5, 4],
    [3, 7, 6, 2],
  ];
  const positions: number[] = [];
  const normals: number[] = [];
  for (const [ia, ib, ic, id] of quads) {
    appendQuad(positions, normals, v[ia], v[ib], v[ic], v[id]);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(positions, 3));
  g.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  return g;
}

function solid(
  x0: number,
  y0: number,
  z0: number,
  x1: number,
  y1: number,
  z1: number,
) {
  return hexFrom([
    [x0, y0, z0],
    [x1, y0, z0],
    [x1, y1, z0],
    [x0, y1, z0],
    [x0, y0, z1],
    [x1, y0, z1],
    [x1, y1, z1],
    [x0, y1, z1],
  ]);
}

function circleHole(cx: number, cy: number, r: number): Path {
  const p = new Path();
  p.absarc(cx, cy, r, 0, Math.PI * 2, true);
  return p;
}

function merge(parts: (BufferGeometry | null | undefined)[]): BufferGeometry {
  const list = (parts.filter(Boolean) as BufferGeometry[]).map((g) => {
    g.deleteAttribute("uv");
    return g.index ? g.toNonIndexed() : g;
  });
  const merged = mergeGeometries(list, false);
  list.forEach((g) => g.dispose());
  if (!merged) return new BufferGeometry();
  merged.computeVertexNormals();
  return merged;
}

export function buildFrameGeometry(spec: CowlSpec): BufferGeometry {
  const L = layout(spec);
  const ox = L.outerW / 2;
  const oy = L.outerH / 2;
  const hx = L.winW / 2;
  const hy = L.winH / 2;

  const outer = new Shape();
  const rr = 7;
  if (spec.cableNotch) {
    notchedRect(outer, -ox, -oy, L.outerW, L.outerH, rr, L.notchW, L.notchH);
  } else {
    roundedRect(outer, -ox, -oy, L.outerW, L.outerH, rr);
  }

  const windowHole = new Path();
  roundedRectPath(windowHole, -hx, -hy, L.winW, L.winH, 3);
  outer.holes.push(windowHole);

  for (const [sx, sy] of cornerScrews(L)) {
    outer.holes.push(circleHole(sx, sy, L.screwR));
  }

  const plate = new ExtrudeGeometry(outer, {
    depth: L.frameT,
    bevelEnabled: false,
    curveSegments: 10,
  });

  const rail = solid(
    -L.railW / 2,
    L.railY0,
    L.railZ0 - 0.2,
    L.railW / 2,
    L.railY1,
    L.railZ1,
  );

  const lip = solid(
    -L.railW / 2,
    L.railY1 - 1.6,
    L.railZ1,
    L.railW / 2,
    L.railY1,
    L.railZ1 + 1.8,
  );

  const parts: BufferGeometry[] = [plate, rail, lip];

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

export function buildCanopyGeometry(spec: CowlSpec): BufferGeometry {
  const L = layout(spec);
  const t = spec.wall;
  const ox = L.outerW / 2;
  const flare = spec.style === "visor" ? 0 : spec.flare;
  const zSide =
    spec.style === "visor" ? Math.min(L.sideZ, L.railZ1 + 18) : L.sideZ;
  const yB = L.yBottom;
  const yRoofBack = L.roofYBack;
  const yRoofFront = L.roofYFront;
  const tv = L.roofThickV;

  const xBackL = -ox;
  const xBackR = ox;
  const xFrontL = -ox - flare;
  const xFrontR = ox + flare;

  const parts: BufferGeometry[] = [];

  parts.push(
    hexFrom([
      [xBackL, yRoofBack - tv, 0.4],
      [xBackR, yRoofBack - tv, 0.4],
      [xBackR, yRoofBack, 0.4],
      [xBackL, yRoofBack, 0.4],
      [xFrontL, yRoofFront - tv, L.roofZ],
      [xFrontR, yRoofFront - tv, L.roofZ],
      [xFrontR, yRoofFront, L.roofZ],
      [xFrontL, yRoofFront, L.roofZ],
    ]),
  );

  const dripTop = yRoofFront;
  const dripBot = yRoofFront - spec.drip;
  parts.push(
    hexFrom([
      [xFrontL, dripBot, L.roofZ - 1],
      [xFrontR, dripBot, L.roofZ - 1],
      [xFrontR, dripTop, L.roofZ - 1],
      [xFrontL, dripTop, L.roofZ - 1],
      [xFrontL, dripBot, L.dripZ],
      [xFrontR, dripBot, L.dripZ],
      [xFrontR, dripTop + 0.6, L.dripZ],
      [xFrontL, dripTop + 0.6, L.dripZ],
    ]),
  );

  const cheekZ1 = zSide;
  for (const side of [-1, 1] as const) {
    const xOut0 = side < 0 ? xBackL : xBackR - t;
    const xOut1 = side < 0 ? xBackL + t : xBackR;
    const xOutF0 = side < 0 ? xFrontL : xFrontR - t;
    const xOutF1 = side < 0 ? xFrontL + t : xFrontR;
    const yTopBack = yRoofBack - tv + 0.4;
    const yTopFront = yRoofFront - tv + 0.4;
    parts.push(
      hexFrom([
        [xOut0, yB, L.railZ0],
        [xOut1, yB, L.railZ0],
        [xOut1, yTopBack, L.railZ0],
        [xOut0, yTopBack, L.railZ0],
        [xOutF0, yB, cheekZ1],
        [xOutF1, yB, cheekZ1],
        [xOutF1, yTopFront, cheekZ1],
        [xOutF0, yTopFront, cheekZ1],
      ]),
    );

    if (spec.drainSlots && spec.style !== "visor") {
      const slotZ = (L.railZ1 + cheekZ1) / 2;
      const sw = 3.2;
      parts.push(
        solid(
          side < 0 ? xOut0 - 0.2 : xOut1 - sw,
          yB,
          slotZ - 4,
          side < 0 ? xOut0 + sw : xOut1 + 0.2,
          yB + 1.6,
          slotZ + 4,
        ),
      );
    }
  }

  const gap = L.hookGap;
  const hookInnerZ0 = L.railZ0 - 1.2;
  const hookInnerZ1 = L.railZ1 + gap;
  const hookY0 = L.railY0 - 2.2;
  const hookY1 = L.railY1 + 2.4;
  const hookW = L.railW - 2;

  parts.push(
    solid(
      -hookW / 2,
      hookY0,
      hookInnerZ0,
      hookW / 2,
      hookY1,
      hookInnerZ0 + t + 0.4,
    ),
  );
  parts.push(
    solid(
      -hookW / 2,
      L.railY1 + gap,
      hookInnerZ0,
      hookW / 2,
      hookY1,
      hookInnerZ1 + t,
    ),
  );
  parts.push(
    solid(
      -hookW / 2,
      hookY0 + 1.5,
      hookInnerZ1,
      hookW / 2,
      hookY1,
      hookInnerZ1 + t,
    ),
  );

  for (const side of [-1, 1] as const) {
    const x0 = side < 0 ? -ox - 0.2 : ox - t;
    const x1 = side < 0 ? -ox + t : ox + 0.2;
    parts.push(solid(x0, L.railY0 - 4, 0.6, x1, L.railY1, L.railZ1 + 1));
  }

  if (spec.safetyScrews) {
    const tabW = 10;
    const tabH = 14;
    for (const side of [-1, 1] as const) {
      const x0 = side < 0 ? -ox : ox - tabW;
      const x1 = side < 0 ? -ox + tabW : ox;
      parts.push(
        solid(
          x0,
          L.railY0 - tabH,
          L.railZ1 - 1,
          x1,
          L.railY0 + 2,
          L.railZ1 + 3.2,
        ),
      );
    }
  }

  const ribZ = Math.min(36, L.roofZ * 0.45);
  parts.push(
    hexFrom([
      [-8, yRoofBack - tv - 10, t],
      [8, yRoofBack - tv - 10, t],
      [8, yRoofBack - tv, t],
      [-8, yRoofBack - tv, t],
      [-8, yRoofBack - tv - 4, ribZ],
      [8, yRoofBack - tv - 4, ribZ],
      [8, yRoofBack - tv, ribZ],
      [-8, yRoofBack - tv, ribZ],
    ]),
  );

  return merge(parts);
}

export function buildSingleGeometry(spec: CowlSpec): BufferGeometry {
  return merge([buildFrameGeometry(spec), buildCanopyGeometry(spec)]);
}

function cornerScrews(L: ReturnType<typeof layout>): [number, number][] {
  const ox = L.outerW / 2 - L.screwInset;
  const oy = L.outerH / 2 - L.screwInset;
  return [
    [-ox, -oy],
    [ox, -oy],
    [-ox, oy],
    [ox, oy],
  ];
}

function notchedRect(
  shape: Shape,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  notchW: number,
  notchH: number,
) {
  const rr = Math.min(r, w / 2, h / 2);
  const nw = Math.min(notchW, w * 0.4) / 2;
  const ny = y + notchH;
  shape.moveTo(x + rr, y);
  shape.lineTo(-nw, y);
  shape.lineTo(-nw, ny);
  shape.quadraticCurveTo(-nw, ny + nw * 0.4, 0, ny + nw * 0.4);
  shape.quadraticCurveTo(nw, ny + nw * 0.4, nw, ny);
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

function roundedRect(
  shape: Shape,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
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

function roundedRectPath(
  path: Path,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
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

export function meshVolumeCm3(geometry: BufferGeometry): number {
  const pos = geometry.getAttribute("position");
  if (!pos) return 0;
  let vol = 0;
  const idx = geometry.getIndex();
  const get = (i: number, out: Vector3) => {
    out.set(pos.getX(i), pos.getY(i), pos.getZ(i));
    return out;
  };
  const a = new Vector3();
  const b = new Vector3();
  const c = new Vector3();
  if (idx) {
    for (let i = 0; i < idx.count; i += 3) {
      get(idx.getX(i), a);
      get(idx.getX(i + 1), b);
      get(idx.getX(i + 2), c);
      vol += signedTet(a, b, c);
    }
  } else {
    for (let i = 0; i < pos.count; i += 3) {
      get(i, a);
      get(i + 1, b);
      get(i + 2, c);
      vol += signedTet(a, b, c);
    }
  }
  return Math.abs(vol) / 1000;
}

function signedTet(a: Vector3, b: Vector3, c: Vector3) {
  return a.dot(new Vector3().crossVectors(b, c)) / 6;
}

export function geometryBounds(geometry: BufferGeometry) {
  geometry.computeBoundingBox();
  const bb = geometry.boundingBox;
  if (!bb) return { w: 0, h: 0, d: 0 };
  return {
    w: bb.max.x - bb.min.x,
    h: bb.max.y - bb.min.y,
    d: bb.max.z - bb.min.z,
  };
}
