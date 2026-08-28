import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import { Scene } from "./scene";

export function StageCanvas() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: false }}
      camera={{ position: [145, 55, 230], fov: 32, near: 1, far: 2400 }}
      onCreated={({ gl }) => {
        gl.setClearColor("#1a1815", 1);
        gl.localClippingEnabled = true;
      }}
    >
      <fog attach="fog" args={["#1a1815", 420, 900]} />
      <hemisphereLight args={["#e8ddd0", "#2a241c", 0.72]} />
      <ambientLight intensity={0.28} />
      <directionalLight
        castShadow
        position={[120, 180, 90]}
        intensity={1.35}
        color="#f2e6d4"
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={10}
        shadow-camera-far={600}
        shadow-camera-left={-180}
        shadow-camera-right={180}
        shadow-camera-top={180}
        shadow-camera-bottom={-180}
      />
      <directionalLight position={[-90, 40, 80]} intensity={0.25} color="#9aa7b0" />
      <Scene />
      <ContactShadows
        position={[0, -118, 40]}
        opacity={0.32}
        scale={360}
        blur={2.4}
        far={90}
        color="#1a1410"
      />
      <OrbitControls
        makeDefault
        target={[0, 8, 42]}
        minDistance={90}
        maxDistance={480}
        maxPolarAngle={Math.PI * 0.49}
        minPolarAngle={0.18}
        enablePan={false}
      />
    </Canvas>
  );
}
