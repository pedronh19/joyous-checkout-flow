import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import { Suspense, useRef, useState } from "react";
import * as THREE from "three";
import frontImg from "@/assets/shampoo-front.png";
import backImg from "@/assets/shampoo-back.png";

function Bottle({ autoRotate }: { autoRotate: boolean }) {
  const group = useRef<THREE.Group>(null);
  const [front, back] = useTexture([frontImg, backImg]);
  front.colorSpace = THREE.SRGBColorSpace;
  back.colorSpace = THREE.SRGBColorSpace;
  front.anisotropy = 8;
  back.anisotropy = 8;

  useFrame((_, delta) => {
    if (group.current && autoRotate) {
      group.current.rotation.y += delta * 0.35;
    }
  });

  // Image aspect (~w/h = 0.66) preserved over a half-cylinder arc length (π·r = w).
  const height = 3.6;
  const radius = 0.76;

  return (
    <group ref={group}>
      {/* Front half */}
      <mesh>
        <cylinderGeometry
          args={[radius, radius, height, 96, 1, true, -Math.PI / 2, Math.PI]}
        />
        <meshStandardMaterial
          map={front}
          transparent
          alphaTest={0.05}
          side={THREE.FrontSide}
          roughness={0.55}
          metalness={0.05}
        />
      </mesh>
      {/* Back half */}
      <mesh rotation={[0, Math.PI, 0]}>
        <cylinderGeometry
          args={[radius, radius, height, 96, 1, true, -Math.PI / 2, Math.PI]}
        />
        <meshStandardMaterial
          map={back}
          transparent
          alphaTest={0.05}
          side={THREE.FrontSide}
          roughness={0.55}
          metalness={0.05}
        />
      </mesh>
    </group>
  );
}

export default function Bottle3D() {
  const [autoRotate, setAutoRotate] = useState(true);

  return (
    <div
      className="w-full h-full cursor-grab active:cursor-grabbing"
      onPointerDown={() => setAutoRotate(false)}
      onPointerUp={() => setAutoRotate(true)}
      onPointerLeave={() => setAutoRotate(true)}
    >
      <Canvas camera={{ position: [0, 0, 5], fov: 35 }} dpr={[1, 2]}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 4, 5]} intensity={1.1} />
        <directionalLight position={[-3, 2, -3]} intensity={0.45} />
        <Suspense fallback={null}>
          <Bottle autoRotate={autoRotate} />
        </Suspense>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 2}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
}
