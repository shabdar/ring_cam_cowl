import { f as Mesh, p as MeshNormalMaterial } from "../_libs/@react-three/drei+[...].mjs";
import { t as STLExporter } from "../_libs/three.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/stl-C26c9i8U.js
var exporter = new STLExporter();
function geometryToStl(geometry) {
	const mesh = new Mesh(geometry, new MeshNormalMaterial());
	const data = exporter.parse(mesh, { binary: true });
	mesh.material.dispose();
	if (typeof data === "string") return new TextEncoder().encode(data).buffer;
	return data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength);
}
function stlBlob(geometry) {
	return new Blob([new Uint8Array(geometryToStl(geometry))], { type: "model/stl" });
}
function slugFor(spec) {
	return `cowl-${spec.style}-${spec.preset}`.replace(/[^a-z0-9-]+/g, "-");
}
//#endregion
export { geometryToStl, slugFor, stlBlob };
