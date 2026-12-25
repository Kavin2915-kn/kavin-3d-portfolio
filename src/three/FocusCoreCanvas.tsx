import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function CrystallineCoreMesh() {
  const knotRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (knotRef.current) {
      knotRef.current.rotation.y += dt * 0.32;
      knotRef.current.rotation.x += dt * 0.14;
    }
    if (cageRef.current) {
      cageRef.current.rotation.y -= dt * 0.16;
      cageRef.current.rotation.z += dt * 0.1;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.45}>
      <group>
        <mesh ref={knotRef}>
          <torusKnotGeometry args={[0.92, 0.24, 112, 16]} />
          <meshPhysicalMaterial
            color="#C62828"
            metalness={0.35}
            roughness={0.22}
            clearcoat={0.85}
            clearcoatRoughness={0.18}
          />
        </mesh>
        <mesh ref={cageRef}>
          <dodecahedronGeometry args={[1.65, 0]} />
          <meshStandardMaterial
            color="#171717"
            wireframe
            transparent
            opacity={0.18}
          />
        </mesh>
      </group>
    </Float>
  );
}

export function FocusCoreCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 5, 5]} intensity={1.3} color="#FFFFFF" />
      <pointLight position={[-3, -2, 3]} intensity={1.2} color="#E53935" distance={10} />
      <CrystallineCoreMesh />
    </Canvas>
  );
}

export default FocusCoreCanvas;
