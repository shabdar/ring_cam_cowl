import { Mesh, MeshNormalMaterial } from "three";
import { STLExporter } from "three/addons/exporters/STLExporter.js";
import type { BufferGeometry } from "three";

const exporter = new STLExporter();

export function geometryToStl(geometry: BufferGeometry): ArrayBuffer {
  const mesh = new Mesh(geometry, new MeshNormalMaterial());
  const data = exporter.parse(mesh, { binary: true });
  mesh.material.dispose();
  if (typeof data === "string") {
    return new TextEncoder().encode(data).buffer;
  }
  return data.buffer.slice(
    data.byteOffset,
    data.byteOffset + data.byteLength,
  );
}

export function stlBlob(geometry: BufferGeometry): Blob {
  return new Blob([new Uint8Array(geometryToStl(geometry))], {
    type: "model/stl",
  });
}

export function slugFor(spec: { preset: string; style: string; build: string }) {
  return `cowl-${spec.style}-${spec.preset}`.replace(/[^a-z0-9-]+/g, "-");
}
