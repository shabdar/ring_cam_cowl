import { useLayoutEffect, useMemo, useRef } from "react";
import {
  BoxGeometry,
  BufferGeometry,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  InstancedBufferAttribute,
  InstancedMesh,
  MeshStandardMaterial,
  Object3D,
  Plane,
  Vector3,
} from "three";
import { buildCanopyGeometry, buildFrameGeometry } from "@/lib/cowl/geometry";
import { layout } from "@/lib/cowl/layout";
import { FINISH } from "@/lib/cowl/presets";
import { useCowlStore } from "@/store/useCowlStore";

const dummy = new Object3D();

export function Scene() {
  const spec = useCowlStore((s) => s.spec);
  const exploded = useCowlStore((s) => s.exploded);
  const showFov = useCowlStore((s) => s.showFov);
  const showCamera = useCowlStore((s) => s.showCamera);
  const view = useCowlStore((s) => s.view);
  const L = layout(spec);

  return (
    <group>
      <BrickWall />
      <group position={[0, 0, 0.4]}>
        <MountPlate
          specWidth={spec.plateWidth}
          specHeight={spec.plateHeight}
          specT={spec.plateThickness}
        />
        {showCamera && (
          <RingCamera
            w={spec.camWidth}
            h={spec.camHeight}
            d={spec.camDepth}
            z0={L.camZ0}
            lensFromTop={spec.lensFromTop}
          />
        )}
        <CowlParts exploded={exploded} view={view} finish={spec.finish} />
        {showFov && showCamera && (
          <FovCone
            origin={[L.lensX, L.lensY, L.lensZ]}
            fovH={spec.fovH}
            fovV={spec.fovV}
            length={120}
          />
        )}
      </group>
    </group>
  );
}

function CowlParts({
  exploded,
  view,
  finish,
}: {
  exploded: boolean;
  view: "solid" | "ghost" | "cutaway";
  finish: keyof typeof FINISH;
}) {
  const spec = useCowlStore((s) => s.spec);
  const frameGeo = useMemo(() => buildFrameGeometry(spec), [spec]);
  const canopyGeo = useMemo(() => buildCanopyGeometry(spec), [spec]);
  const hex = FINISH[finish].hex;
  const opacity = view === "ghost" ? 0.42 : 1;
  const clip = useMemo(
    () => (view === "cutaway" ? [new Plane(new Vector3(-1, 0, 0), 2)] : []),
    [view],
  );

  useLayoutEffect(() => {
    return () => {
      frameGeo.dispose();
      canopyGeo.dispose();
    };
  }, [frameGeo, canopyGeo]);

  return (
    <group>
      <mesh geometry={frameGeo} castShadow receiveShadow>
        <meshStandardMaterial
          color={hex}
          roughness={0.62}
          metalness={0.04}
          transparent={opacity < 1}
          opacity={opacity}
          clippingPlanes={clip}
          clipShadows
        />
      </mesh>
      <group position={[0, exploded ? 28 : 0, exploded ? 10 : 0]}>
        <mesh geometry={canopyGeo} castShadow receiveShadow>
          <meshStandardMaterial
            color={hex}
            roughness={0.58}
            metalness={0.05}
            transparent={opacity < 1}
            opacity={opacity}
            side={DoubleSide}
            clippingPlanes={clip}
            clipShadows
          />
        </mesh>
      </group>
    </group>
  );
}

function RingCamera({
  w,
  h,
  d,
  z0,
  lensFromTop,
}: {
  w: number;
  h: number;
  d: number;
  z0: number;
  lensFromTop: number;
}) {
  const lensY = h / 2 - lensFromTop;
  return (
    <group position={[0, 0, z0 + d / 2]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color="#e8e4dc" roughness={0.48} metalness={0.08} />
      </mesh>
      <mesh position={[0, 0, d / 2 - 0.6]} castShadow>
        <boxGeometry args={[w - 4, h - 4, 1.4]} />
        <meshStandardMaterial color="#1a1b1d" roughness={0.4} />
      </mesh>
      <mesh
        position={[0, lensY, d / 2 + 0.4]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
      >
        <cylinderGeometry args={[13.5, 13.5, 4, 40]} />
        <meshStandardMaterial color="#111213" roughness={0.28} metalness={0.35} />
      </mesh>
      <mesh position={[0, lensY, d / 2 + 2.2]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[10.5, 10.5, 2, 40]} />
        <meshStandardMaterial color="#0b1c24" roughness={0.08} metalness={0.7} />
      </mesh>
      <mesh position={[0, lensY, d / 2 + 2.8]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[4.2, 4.2, 1.2, 28]} />
        <meshStandardMaterial color="#143047" roughness={0.12} metalness={0.5} />
      </mesh>
      <mesh position={[0, -h / 2 + 10, d / 2 + 0.5]}>
        <sphereGeometry args={[1.6, 16, 16]} />
        <meshStandardMaterial
          color="#3dd68c"
          emissive="#1f8a52"
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}

function MountPlate({
  specWidth,
  specHeight,
  specT,
}: {
  specWidth: number;
  specHeight: number;
  specT: number;
}) {
  return (
    <group position={[0, 0, specT / 2]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[specWidth, specHeight, specT]} />
        <meshStandardMaterial color="#1c1d1f" roughness={0.7} />
      </mesh>
      <mesh position={[0, specHeight * 0.12, specT / 2 + 0.2]}>
        <boxGeometry args={[specWidth * 0.42, specHeight * 0.38, 1]} />
        <meshStandardMaterial color="#111213" roughness={0.85} />
      </mesh>
      <mesh
        position={[specWidth * 0.22, specHeight * 0.02, specT / 2 + 0.25]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <cylinderGeometry args={[4.5, 4.5, 1.2, 20]} />
        <meshStandardMaterial color="#0e0f10" />
      </mesh>
      <mesh position={[0, -specHeight * 0.32, specT / 2 + 0.3]}>
        <boxGeometry args={[22, 18, 0.6]} />
        <meshStandardMaterial color="#f2f0ea" roughness={0.9} />
      </mesh>
      {([-1, 1] as const).flatMap((sx) =>
        ([-1, 1] as const).map((sy) => (
          <mesh
            key={`${sx}${sy}`}
            position={[
              sx * (specWidth / 2 - 8),
              sy * (specHeight / 2 - 9),
              specT / 2 + 0.8,
            ]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry args={[2.2, 2.2, 1.6, 12]} />
            <meshStandardMaterial
              color="#c9cdd1"
              metalness={0.6}
              roughness={0.28}
            />
          </mesh>
        )),
      )}
    </group>
  );
}

function FovCone({
  origin,
  fovH,
  fovV,
  length,
}: {
  origin: [number, number, number];
  fovH: number;
  fovV: number;
  length: number;
}) {
  const geo = useMemo(() => {
    const hw = Math.tan(((fovH / 2) * Math.PI) / 180) * length;
    const hh = Math.tan(((fovV / 2) * Math.PI) / 180) * length;
    const o = new Vector3(0, 0, 0);
    const corners = [
      new Vector3(-hw, -hh, length),
      new Vector3(hw, -hh, length),
      new Vector3(hw, hh, length),
      new Vector3(-hw, hh, length),
    ];
    const positions: number[] = [];
    const push = (a: Vector3, b: Vector3, c: Vector3) => {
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
  }, [fovH, fovV, length]);

  useLayoutEffect(() => () => geo.dispose(), [geo]);

  return (
    <mesh position={origin} geometry={geo} renderOrder={2}>
      <meshStandardMaterial
        color="#6b8f7a"
        transparent
        opacity={0.09}
        depthWrite={false}
        side={DoubleSide}
        emissive="#6b8f7a"
        emissiveIntensity={0.15}
      />
    </mesh>
  );
}

function BrickWall() {
  const meshRef = useRef<InstancedMesh>(null);
  const cols = 14;
  const rows = 16;
  const brickW = 203;
  const brickH = 57;
  const mortar = 10;
  const count = cols * rows;

  const material = useMemo(
    () =>
      new MeshStandardMaterial({
        color: "#c4b39a",
        roughness: 0.92,
        metalness: 0.02,
      }),
    [],
  );
  const geometry = useMemo(() => new BoxGeometry(brickW - 1, brickH - 1, 18), []);
  const colorAttr = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const palette = ["#cbb89a", "#b9a486", "#d2c1a4", "#a89274", "#c4ae90"];
    const c = new Color();
    for (let i = 0; i < count; i++) {
      c.set(palette[i % palette.length]);
      arr[i * 3] = c.r;
      arr[i * 3 + 1] = c.g;
      arr[i * 3 + 2] = c.b;
    }
    return new InstancedBufferAttribute(arr, 3);
  }, [count]);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    mesh.instanceColor = colorAttr;
    let i = 0;
    for (let r = 0; r < rows; r++) {
      const stagger = r % 2 === 0 ? 0 : brickW / 2;
      for (let c = 0; c < cols; c++) {
        const x = (c - cols / 2) * (brickW + mortar) + stagger;
        const y = (r - rows / 2) * (brickH + mortar) + 10;
        dummy.position.set(x, y, -9);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        i++;
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [cols, rows, brickW, brickH, mortar, colorAttr]);

  return (
    <group>
      <mesh position={[0, 0, -19]} receiveShadow>
        <boxGeometry
          args={[
            cols * (brickW + mortar) + 80,
            rows * (brickH + mortar) + 40,
            8,
          ]}
        />
        <meshStandardMaterial color="#9a9386" roughness={1} />
      </mesh>
      <instancedMesh
        ref={meshRef}
        args={[geometry, material, count]}
        castShadow
        receiveShadow
      />
    </group>
  );
}
