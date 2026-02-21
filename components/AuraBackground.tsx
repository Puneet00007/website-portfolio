'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere } from '@react-three/drei';
import { useRef } from 'react';
import type { Mesh } from 'three';

function AuraMesh({ pointer }: { pointer: { x: number; y: number } }) {
  const mesh = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = clock.elapsedTime * 0.06 + pointer.y * 0.4;
    mesh.current.rotation.y = clock.elapsedTime * 0.12 + pointer.x * 0.4;
  });

  return (
    <Sphere ref={mesh} args={[1.8, 64, 64]} scale={2.3}>
      <MeshDistortMaterial color="#6ee7ff" speed={1.2} distort={0.35} roughness={0.1} transparent opacity={0.5} />
    </Sphere>
  );
}

export default function AuraBackground({ pointer }: { pointer: { x: number; y: number } }) {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas dpr={[1, 1.8]} camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <pointLight position={[10, 10, 10]} intensity={2.2} color="#8b5cf6" />
        <AuraMesh pointer={pointer} />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-indigo-950/70 to-black/90" />
    </div>
  );
}
