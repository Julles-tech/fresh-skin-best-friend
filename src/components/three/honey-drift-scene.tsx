"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";

const PALETTE = ["#c68a3e", "#7d7d4a", "#e0b06b", "#a3a375"];

type Drop = {
  position: [number, number, number];
  scale: number;
  color: string;
  speed: number;
};

// Deterministic pseudo-random in [0, 1), pure in `seed` — keeps drop layout
// stable across renders without calling Math.random() during render.
function pseudoRandom(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

// Computed once at module load, not during a component render.
const DROPS: Drop[] = Array.from({ length: 9 }, (_, i) => ({
  position: [
    (pseudoRandom(i * 3 + 1) - 0.5) * 7,
    (pseudoRandom(i * 3 + 2) - 0.5) * 5,
    (pseudoRandom(i * 3 + 3) - 0.5) * 3,
  ],
  scale: 0.4 + pseudoRandom(i * 7 + 1) * 0.9,
  color: PALETTE[i % PALETTE.length],
  speed: 0.6 + pseudoRandom(i * 11 + 1) * 0.8,
}));

function Drops() {
  return (
    <>
      {DROPS.map((drop, i) => (
        <Float key={i} speed={drop.speed} rotationIntensity={0.3} floatIntensity={1.4}>
          <mesh position={drop.position} scale={drop.scale}>
            <sphereGeometry args={[1, 32, 32]} />
            <MeshDistortMaterial
              color={drop.color}
              distort={0.3}
              speed={1.2}
              roughness={0.25}
              metalness={0.05}
              transparent
              opacity={0.85}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function ParallaxRig() {
  const { camera, pointer } = useThree();
  // useFrame runs on the render-loop tick, outside React's render phase —
  // mutating the camera imperatively here is the standard react-three-fiber
  // pattern, not a React render-purity violation.
  /* eslint-disable react-hooks/immutability */
  useFrame(() => {
    camera.position.x += (pointer.x * 0.6 - camera.position.x) * 0.03;
    camera.position.y += (pointer.y * 0.4 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);
  });
  /* eslint-enable react-hooks/immutability */
  return null;
}

export function HoneyDriftScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0, 8], fov: 45 }}
      className="!absolute inset-0"
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 4, 4]} intensity={1.1} color="#fff4de" />
      <directionalLight position={[-4, -2, -3]} intensity={0.4} color="#7d7d4a" />
      <Drops />
      <ParallaxRig />
    </Canvas>
  );
}
