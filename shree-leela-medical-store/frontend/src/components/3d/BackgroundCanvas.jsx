import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';

function Capsule({ position, color }) {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh position={position} castShadow receiveShadow>
        <capsuleGeometry args={[0.3, 1, 16, 32]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.7} />
      </mesh>
    </Float>
  );
}

const capsules = [
  { position: [-2, 1, -2], color: '#00bcd4' },
  { position: [2, 2, 1], color: '#ff5252' },
  { position: [0, -1, 2], color: '#fff' },
  { position: [1.5, -2, -1], color: '#0097a7' },
  { position: [-1.5, 2, 1], color: '#b2ebf2' }
];

const BackgroundCanvas = () => (
  <div className="fixed inset-0 -z-10">
    <Canvas camera={{ position: [0, 0, 7], fov: 60 }} shadows>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 10, 7]} intensity={0.7} />
      {capsules.map((c, i) => (
        <Capsule key={i} position={c.position} color={c.color} />
      ))}
      <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
    </Canvas>
  </div>
);

export default BackgroundCanvas;
