import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useInView } from '../../hooks/useInView';
import { usePerformanceProfile } from '../../hooks/usePerformanceProfile';
import { WebGLErrorBoundary } from '../ui/WebGLErrorBoundary';

interface PulseEdge {
  start: THREE.Vector3;
  end: THREE.Vector3;
  speed: number;
  offset: number;
}

function NeuralCore({
  reducedMotion,
  isLowPower,
}: {
  reducedMotion: boolean;
  isLowPower: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Group>(null);
  const pulsePointsRef = useRef<THREE.Points>(null);
  const hoveredRef = useRef(false);
  const hoverEnergyRef = useRef(0);
  const { pointer } = useThree();

  const { nodePositions, linePositions, pulseEdges, pulsePositions } = useMemo(() => {
    const count = isLowPower ? 28 : 52;
    const pts: THREE.Vector3[] = [];
    const goldenRatio = (1 + Math.sqrt(5)) / 2;

    for (let i = 0; i < count; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const radius = 1.65 + (i % 3) * 0.16;
      pts.push(
        new THREE.Vector3(
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.sin(phi) * Math.sin(theta),
          radius * Math.cos(phi)
        )
      );
    }

    const segments: number[] = [];
    const allEdges: Array<[THREE.Vector3, THREE.Vector3]> = [];
    const maxDist = isLowPower ? 1.32 : 1.15;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < maxDist) {
          segments.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
          allEdges.push([pts[i], pts[j]]);
        }
      }
    }

    // Select a deterministic subset of edges for traveling synaptic energy pulses
    const pulseCount = Math.min(isLowPower ? 16 : 36, allEdges.length);
    const selectedEdges: PulseEdge[] = [];
    const step = Math.max(1, Math.floor(allEdges.length / Math.max(1, pulseCount)));
    for (let i = 0; i < pulseCount; i++) {
      const [start, end] = allEdges[(i * step) % allEdges.length];
      selectedEdges.push({
        start,
        end,
        speed: 0.35 + ((i * 17) % 10) * 0.055,
        offset: (i * 0.27) % 1,
      });
    }

    const flatNodes = new Float32Array(pts.length * 3);
    pts.forEach((p, idx) => {
      flatNodes[idx * 3] = p.x;
      flatNodes[idx * 3 + 1] = p.y;
      flatNodes[idx * 3 + 2] = p.z;
    });

    const initialPulses = new Float32Array(selectedEdges.length * 3);
    selectedEdges.forEach((edge, idx) => {
      initialPulses[idx * 3] = edge.start.x;
      initialPulses[idx * 3 + 1] = edge.start.y;
      initialPulses[idx * 3 + 2] = edge.start.z;
    });

    return {
      nodePositions: flatNodes,
      linePositions: new Float32Array(segments),
      pulseEdges: selectedEdges,
      pulsePositions: initialPulses,
    };
  }, [isLowPower]);

  useFrame((state, delta) => {
    if (!groupRef.current || reducedMotion) return;

    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.getElapsedTime();

    hoverEnergyRef.current = THREE.MathUtils.lerp(
      hoverEnergyRef.current,
      hoveredRef.current ? 1 : 0,
      0.06
    );
    const speedBoost = 1 + hoverEnergyRef.current * 0.7;

    groupRef.current.rotation.y += dt * 0.14 * speedBoost;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      pointer.y * 0.32 + Math.sin(elapsed * 0.35) * 0.08,
      0.045
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -pointer.x * 0.24,
      0.045
    );

    if (innerCoreRef.current) {
      const pulseScale = 1 + Math.sin(elapsed * 1.8) * 0.035 + hoverEnergyRef.current * 0.05;
      innerCoreRef.current.scale.setScalar(pulseScale);
    }

    if (wireframeRef.current) {
      wireframeRef.current.rotation.y -= dt * 0.12 * speedBoost;
      wireframeRef.current.rotation.x += dt * 0.05;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.16 * speedBoost;
      outerRingRef.current.rotation.x = Math.PI / 3 + Math.sin(elapsed * 0.4) * 0.12;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= dt * 0.24 * speedBoost;
      innerRingRef.current.rotation.y = Math.PI / 4 + Math.cos(elapsed * 0.35) * 0.14;
    }

    // Animate traveling synaptic energy pulses along neural edges
    if (pulsePointsRef.current && pulseEdges.length > 0) {
      const posAttr = pulsePointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < pulseEdges.length; i++) {
        const edge = pulseEdges[i];
        const t = (elapsed * edge.speed * speedBoost + edge.offset) % 1;
        // Smooth ping-pong or directional flow
        arr[i * 3] = edge.start.x + (edge.end.x - edge.start.x) * t;
        arr[i * 3 + 1] = edge.start.y + (edge.end.y - edge.start.y) * t;
        arr[i * 3 + 2] = edge.start.z + (edge.end.z - edge.start.z) * t;
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.3} rotationIntensity={0.22} floatIntensity={0.5}>
      <group
        ref={groupRef}
        onPointerOver={() => {
          hoveredRef.current = true;
        }}
        onPointerOut={() => {
          hoveredRef.current = false;
        }}
      >
        {/* Inner liquid-energy intelligence core */}
        <mesh ref={innerCoreRef}>
          <icosahedronGeometry args={[0.88, isLowPower ? 2 : 4]} />
          <MeshDistortMaterial
            color="#101A30"
            emissive="#4D8DFF"
            emissiveIntensity={0.48}
            metalness={0.82}
            roughness={0.18}
            distort={reducedMotion ? 0 : 0.28}
            speed={reducedMotion ? 0 : 2.1}
          />
        </mesh>

        {/* Outer atmospheric aura shell */}
        <mesh scale={1.12}>
          <sphereGeometry args={[0.92, 24, 24]} />
          <meshBasicMaterial
            color="#4D8DFF"
            transparent
            opacity={0.07}
            side={THREE.BackSide}
            depthWrite={false}
          />
        </mesh>

        {/* Precision counter-rotating geodesic wireframe shell */}
        <mesh ref={wireframeRef} scale={1.2}>
          <icosahedronGeometry args={[0.95, 1]} />
          <meshBasicMaterial color="#4D8DFF" wireframe transparent opacity={0.34} />
        </mesh>

        {/* Secondary violet inner octahedron lattice */}
        <mesh scale={0.62} rotation={[0.4, 0.8, 0.2]}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#8B5CF6"
            emissive="#8B5CF6"
            emissiveIntensity={0.7}
            wireframe
            transparent
            opacity={0.8}
          />
        </mesh>

        {/* Synaptic connections */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color="#4D8DFF" transparent opacity={0.22} />
        </lineSegments>

        {/* Neural nodes */}
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
          </bufferGeometry>
          <pointsMaterial
            color="#9AC0FF"
            size={0.07}
            sizeAttenuation
            transparent
            opacity={0.85}
          />
        </points>

        {/* Live traveling synaptic energy pulses */}
        <points ref={pulsePointsRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[pulsePositions, 3]} />
          </bufferGeometry>
          <pointsMaterial
            color="#E0F2FE"
            size={0.11}
            sizeAttenuation
            transparent
            opacity={0.95}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>

        {/* Outer orbital ring + glowing satellite node */}
        <group ref={outerRingRef} rotation={[Math.PI / 3, 0.2, 0]}>
          <mesh>
            <torusGeometry args={[2.35, 0.011, 12, isLowPower ? 64 : 110]} />
            <meshBasicMaterial color="#4D8DFF" transparent opacity={0.35} />
          </mesh>
          <mesh position={[2.35, 0, 0]}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshBasicMaterial color="#9AC0FF" />
          </mesh>
          <mesh position={[-2.35, 0, 0]}>
            <sphereGeometry args={[0.04, 12, 12]} />
            <meshBasicMaterial color="#4D8DFF" />
          </mesh>
        </group>

        {/* Inner orbital ring + violet satellite node */}
        <group ref={innerRingRef} rotation={[-Math.PI / 3.2, 0.45, 0]}>
          <mesh>
            <torusGeometry args={[2.0, 0.009, 12, isLowPower ? 64 : 96]} />
            <meshBasicMaterial color="#8B5CF6" transparent opacity={0.35} />
          </mesh>
          <mesh position={[0, 2.0, 0]}>
            <octahedronGeometry args={[0.07, 0]} />
            <meshBasicMaterial color="#C4B5FD" />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

function CameraRig({ reducedMotion }: { reducedMotion: boolean }) {
  useFrame((state) => {
    if (reducedMotion) return;
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      state.pointer.x * 0.55,
      0.035
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      state.pointer.y * 0.4,
      0.035
    );
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

function HeroFallbackVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="animate-ambient relative h-72 w-72 rounded-full border border-[#4D8DFF]/30 bg-gradient-to-br from-[#4D8DFF]/15 via-[#101827]/70 to-[#8B5CF6]/20 shadow-[0_0_90px_rgba(77,141,255,0.2)] sm:h-80 sm:w-80">
        <div className="absolute inset-6 rounded-full border border-dashed border-[#8B5CF6]/40" />
        <div className="absolute inset-14 rounded-full border border-[#4D8DFF]/40 bg-[#080B12]/70" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-24 w-24 rotate-45 rounded-2xl border border-[#4D8DFF]/50 bg-gradient-to-br from-[#4D8DFF]/25 to-[#8B5CF6]/25" />
        </div>
      </div>
    </div>
  );
}

export default function HeroBrainScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef);
  const { webglSupported, prefersReducedMotion, isLowPower, dpr } = usePerformanceProfile();

  if (!webglSupported) {
    return <HeroFallbackVisual />;
  }

  return (
    <WebGLErrorBoundary fallback={<HeroFallbackVisual />}>
      <div ref={containerRef} className="h-full w-full" aria-hidden="true">
        <Canvas
          frameloop={inView && !prefersReducedMotion ? 'always' : 'demand'}
          dpr={dpr}
          camera={{ position: [0, 0, 6.2], fov: 44 }}
          gl={{ antialias: !isLowPower, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[5, 5, 5]} intensity={1.35} color="#9AC0FF" />
          <pointLight position={[-4, -3, 3]} intensity={1.5} color="#8B5CF6" />
          <pointLight position={[3, 4, -2]} intensity={1.0} color="#4D8DFF" />

          <NeuralCore reducedMotion={prefersReducedMotion} isLowPower={isLowPower} />

          {!prefersReducedMotion && (
            <Sparkles
              count={isLowPower ? 30 : 65}
              scale={7.2}
              size={1.6}
              speed={0.28}
              opacity={0.45}
              color="#7FB0FF"
            />
          )}

          <CameraRig reducedMotion={prefersReducedMotion} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
