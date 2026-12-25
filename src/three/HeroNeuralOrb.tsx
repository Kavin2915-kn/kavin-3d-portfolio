import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface SceneProps {
  pointerX: number;
  pointerY: number;
  compact?: boolean;
}

function NeuralOrbCluster({ pointerX, pointerY, compact = false }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const nodeCount = compact ? 38 : 64;

  // Precompute deterministic Fibonacci-sphere neural nodes and nearby edge connections
  const { nodePositions, linePositions } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const radius = compact ? 1.85 : 2.15;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const jitter = 0.92 + Math.sin(i * 7.3) * 0.12;
      pts.push(
        new THREE.Vector3(
          Math.cos(theta) * rAtY * radius * jitter,
          y * radius * jitter,
          Math.sin(theta) * rAtY * radius * jitter
        )
      );
    }

    const nodes = new Float32Array(pts.length * 3);
    pts.forEach((p, idx) => {
      nodes[idx * 3] = p.x;
      nodes[idx * 3 + 1] = p.y;
      nodes[idx * 3 + 2] = p.z;
    });

    const segments: number[] = [];
    const maxDist = compact ? 1.35 : 1.48;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < maxDist) {
          segments.push(
            pts[i].x,
            pts[i].y,
            pts[i].z,
            pts[j].x,
            pts[j].y,
            pts[j].z
          );
        }
      }
    }

    return {
      nodePositions: nodes,
      linePositions: new Float32Array(segments),
    };
  }, [nodeCount, compact]);

  // Subtle satellite geometry coordinates
  const satellites = useMemo(
    () => [
      { pos: [-2.6, 1.3, 0.2] as [number, number, number], scale: 0.16 },
      { pos: [2.7, -0.8, 0.4] as [number, number, number], scale: 0.14 },
      { pos: [2.2, 1.85, -0.6] as [number, number, number], scale: 0.11 },
      { pos: [-2.2, -1.65, -0.2] as [number, number, number], scale: 0.12 },
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      const targetRotY = t * 0.14 + pointerX * 0.42;
      const targetRotX = Math.sin(t * 0.35) * 0.08 + pointerY * 0.26;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        dt * 4
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        dt * 4
      );
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.18;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x += dt * 0.14;
      ringBRef.current.rotation.y -= dt * 0.09;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.y += dt * 0.22;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * 0.2;
      coreRef.current.rotation.z += dt * 0.1;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.18} floatIntensity={0.35}>
      <group ref={groupRef}>
        {/* Inner subtle icosahedral wireframe sphere */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[compact ? 1.35 : 1.55, 1]} />
          <meshStandardMaterial
            color="#C62828"
            wireframe
            transparent
            opacity={0.22}
            roughness={0.3}
            metalness={0.5}
          />
        </mesh>

        {/* Soft translucent red depth orb inside the lattice */}
        <mesh>
          <sphereGeometry args={[compact ? 1.1 : 1.25, 32, 32]} />
          <meshPhysicalMaterial
            color="#E53935"
            transparent
            opacity={0.075}
            roughness={0.2}
            metalness={0.1}
            clearcoat={0.6}
          />
        </mesh>

        {/* Neural lattice edges */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[linePositions, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#C62828" transparent opacity={0.24} />
        </lineSegments>

        {/* Neural lattice nodes */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[nodePositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            color="#C62828"
            size={compact ? 0.085 : 0.095}
            transparent
            opacity={0.85}
            sizeAttenuation
          />
        </points>

        {/* Precision gimbal orbital rings */}
        <mesh ref={ringARef} rotation={[Math.PI * 0.42, 0.25, 0]}>
          <torusGeometry args={[compact ? 2.25 : 2.55, 0.012, 16, 120]} />
          <meshStandardMaterial
            color="#C62828"
            transparent
            opacity={0.45}
            metalness={0.6}
            roughness={0.25}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[-Math.PI * 0.28, -0.5, 0.3]}>
          <torusGeometry args={[compact ? 2.5 : 2.85, 0.008, 12, 120]} />
          <meshStandardMaterial
            color="#171717"
            transparent
            opacity={0.22}
            metalness={0.5}
            roughness={0.4}
          />
        </mesh>

        <mesh ref={ringCRef} rotation={[0.15, Math.PI * 0.15, 0.8]}>
          <torusGeometry args={[compact ? 1.95 : 2.22, 0.007, 12, 100]} />
          <meshStandardMaterial
            color="#E53935"
            transparent
            opacity={0.35}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>

        {/* Floating architectural octahedrons */}
        {satellites.map((sat, idx) => (
          <mesh key={idx} position={sat.pos} scale={sat.scale}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#C62828' : '#171717'}
              transparent
              opacity={idx % 2 === 0 ? 0.82 : 0.4}
              roughness={0.25}
              metalness={0.7}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

interface HeroNeuralOrbProps {
  pointerX: number;
  pointerY: number;
  compact?: boolean;
}

export function HeroNeuralOrb({ pointerX, pointerY, compact = false }: HeroNeuralOrbProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, compact ? 6.2 : 6.4], fov: 44 }}
      dpr={[1, 1.75]}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.95} />
      <directionalLight position={[5, 5, 5]} intensity={1.1} color="#FFFFFF" />
      <pointLight position={[-4, 2, 4]} intensity={1.6} color="#E53935" distance={14} />
      <pointLight position={[4, -3, 2]} intensity={0.85} color="#C62828" distance={12} />
      <NeuralOrbCluster pointerX={pointerX} pointerY={pointerY} compact={compact} />
    </Canvas>
  );
}

export default HeroNeuralOrb;
