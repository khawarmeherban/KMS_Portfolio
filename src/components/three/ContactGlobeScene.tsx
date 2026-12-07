import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useInView } from '../../hooks/useInView';
import { usePerformanceProfile } from '../../hooks/usePerformanceProfile';
import { WebGLErrorBoundary } from '../ui/WebGLErrorBoundary';

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

// Rawalpindi/Islamabad hub + global engineering destinations
const HUB_COORDS: Array<{ lat: number; lon: number; isOrigin?: boolean }> = [
  { lat: 33.68, lon: 73.04, isOrigin: true }, // Islamabad / Rawalpindi
  { lat: 51.51, lon: -0.13 }, // London
  { lat: 37.77, lon: -122.42 }, // San Francisco
  { lat: 1.35, lon: 103.82 }, // Singapore
  { lat: 25.2, lon: 55.27 }, // Dubai
  { lat: 35.68, lon: 139.65 }, // Tokyo
];

function DigitalGlobe({
  reducedMotion,
  isLowPower,
}: {
  reducedMotion: boolean;
  isLowPower: boolean;
}) {
  const globeRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const packetPointsRef = useRef<THREE.Points>(null);

  const { dots, hubs, arcCurves, arcLinePositions, initialPackets } = useMemo(() => {
    const count = isLowPower ? 150 : 280;
    const positions = new Float32Array(count * 3);
    const goldenRatio = (1 + Math.sqrt(5)) / 2;

    for (let i = 0; i < count; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const r = 1.58;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }

    const hubVectors = HUB_COORDS.map((c) => ({
      pos: latLonToVector3(c.lat, c.lon, 1.56),
      isOrigin: Boolean(c.isOrigin),
    }));

    const origin = hubVectors[0].pos;
    const curves: THREE.QuadraticBezierCurve3[] = [];
    const arcSegments: number[] = [];

    for (let i = 1; i < hubVectors.length; i++) {
      const target = hubVectors[i].pos;
      const mid = origin.clone().add(target).multiplyScalar(0.5);
      const dist = origin.distanceTo(target);
      mid.normalize().multiplyScalar(1.56 + dist * 0.28);

      const curve = new THREE.QuadraticBezierCurve3(origin, mid, target);
      curves.push(curve);

      const sampled = curve.getPoints(28);
      for (let s = 0; s < sampled.length - 1; s++) {
        arcSegments.push(
          sampled[s].x,
          sampled[s].y,
          sampled[s].z,
          sampled[s + 1].x,
          sampled[s + 1].y,
          sampled[s + 1].z
        );
      }
    }

    const packets = new Float32Array(curves.length * 3);
    curves.forEach((curve, idx) => {
      const p = curve.getPoint(0);
      packets[idx * 3] = p.x;
      packets[idx * 3 + 1] = p.y;
      packets[idx * 3 + 2] = p.z;
    });

    return {
      dots: positions,
      hubs: hubVectors,
      arcCurves: curves,
      arcLinePositions: new Float32Array(arcSegments),
      initialPackets: packets,
    };
  }, [isLowPower]);

  const tempVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    if (reducedMotion || !globeRef.current) return;
    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.getElapsedTime();

    globeRef.current.rotation.y += dt * 0.18;
    globeRef.current.rotation.x = THREE.MathUtils.lerp(
      globeRef.current.rotation.x,
      state.pointer.y * 0.28 + 0.15,
      0.045
    );
    globeRef.current.rotation.z = THREE.MathUtils.lerp(
      globeRef.current.rotation.z,
      -state.pointer.x * 0.18,
      0.045
    );

    if (ring1Ref.current) ring1Ref.current.rotation.z += dt * 0.12;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= dt * 0.09;

    // Animate glowing data packets flying along each geodesic arc
    if (packetPointsRef.current && arcCurves.length > 0) {
      const posAttr = packetPointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < arcCurves.length; i++) {
        const t = (elapsed * (0.36 + i * 0.06) + i * 0.21) % 1;
        arcCurves[i].getPoint(t, tempVec);
        arr[i * 3] = tempVec.x;
        arr[i * 3 + 1] = tempVec.y;
        arr[i * 3 + 2] = tempVec.z;
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.15} floatIntensity={0.38} rotationIntensity={0.15}>
      <group ref={globeRef}>
        {/* Core planet sphere */}
        <mesh>
          <sphereGeometry args={[1.48, isLowPower ? 20 : 32, isLowPower ? 20 : 32]} />
          <meshStandardMaterial
            color="#0A1222"
            emissive="#4D8DFF"
            emissiveIntensity={0.18}
            roughness={0.35}
            metalness={0.75}
          />
        </mesh>

        {/* Atmospheric holographic halo */}
        <mesh scale={1.12}>
          <sphereGeometry args={[1.48, 24, 24]} />
          <meshBasicMaterial
            color="#4D8DFF"
            transparent
            opacity={0.08}
            side={THREE.BackSide}
            depthWrite={false}
          />
        </mesh>

        {/* Latitude/longitude wireframe */}
        <mesh scale={1.03}>
          <sphereGeometry args={[1.48, 18, 18]} />
          <meshBasicMaterial color="#4D8DFF" wireframe transparent opacity={0.16} />
        </mesh>

        {/* Surface dot matrix */}
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[dots, 3]} />
          </bufferGeometry>
          <pointsMaterial color="#9AC0FF" size={0.045} sizeAttenuation transparent opacity={0.82} />
        </points>

        {/* Geodesic connection arcs */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[arcLinePositions, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color="#8B5CF6" transparent opacity={0.55} />
        </lineSegments>

        {/* Live traveling data packets on arcs */}
        <points ref={packetPointsRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[initialPackets, 3]} />
          </bufferGeometry>
          <pointsMaterial
            color="#E0F2FE"
            size={0.13}
            sizeAttenuation
            transparent
            opacity={1}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>

        {/* Glowing beacon hubs */}
        {hubs.map((hub, idx) => (
          <mesh key={idx} position={hub.pos}>
            <sphereGeometry args={[hub.isOrigin ? 0.07 : 0.045, 12, 12]} />
            <meshBasicMaterial color={hub.isOrigin ? '#38BDF8' : '#C4B5FD'} />
          </mesh>
        ))}

        {/* Orbital satellite rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2.4, 0.3, 0]}>
          <torusGeometry args={[2.05, 0.01, 10, isLowPower ? 64 : 100]} />
          <meshBasicMaterial color="#8B5CF6" transparent opacity={0.38} />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 3, 0.6, 0]}>
          <torusGeometry args={[2.3, 0.008, 10, isLowPower ? 64 : 100]} />
          <meshBasicMaterial color="#4D8DFF" transparent opacity={0.26} />
        </mesh>
      </group>
    </Float>
  );
}

function GlobeFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="animate-ambient relative h-52 w-52 rounded-full border border-[#4D8DFF]/35 bg-gradient-to-br from-[#4D8DFF]/15 via-[#101827] to-[#8B5CF6]/20 shadow-[0_0_70px_rgba(77,141,255,0.18)]">
        <div className="absolute inset-4 rounded-full border border-dashed border-[#4D8DFF]/30" />
        <div className="absolute inset-10 rounded-full border border-[#8B5CF6]/35" />
      </div>
    </div>
  );
}

export default function ContactGlobeScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef);
  const { webglSupported, prefersReducedMotion, isLowPower, dpr } = usePerformanceProfile();

  if (!webglSupported) {
    return <GlobeFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<GlobeFallback />}>
      <div ref={containerRef} className="h-full w-full" aria-hidden="true">
        <Canvas
          frameloop={inView && !prefersReducedMotion ? 'always' : 'demand'}
          dpr={dpr}
          camera={{ position: [0, 0, 5.4], fov: 44 }}
          gl={{ antialias: !isLowPower, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[4, 4, 5]} intensity={1.2} color="#9AC0FF" />
          <pointLight position={[-4, -3, 3]} intensity={1.3} color="#8B5CF6" />
          <DigitalGlobe reducedMotion={prefersReducedMotion} isLowPower={isLowPower} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
