import { useEffect, useMemo, useRef, type ComponentRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useInView } from '../../hooks/useInView';
import { usePerformanceProfile } from '../../hooks/usePerformanceProfile';
import { WebGLErrorBoundary } from '../ui/WebGLErrorBoundary';

const CATEGORY_COLORS: Record<string, { primary: string; secondary: string }> = {
  all: { primary: '#4D8DFF', secondary: '#8B5CF6' },
  programming: { primary: '#4D8DFF', secondary: '#38BDF8' },
  frontend: { primary: '#60A5FA', secondary: '#818CF8' },
  backend: { primary: '#34D399', secondary: '#4D8DFF' },
  ai: { primary: '#8B5CF6', secondary: '#4D8DFF' },
  tools: { primary: '#38BDF8', secondary: '#8B5CF6' },
  design: { primary: '#A78BFA', secondary: '#60A5FA' },
};

const DISCIPLINES = ['programming', 'frontend', 'backend', 'ai', 'tools', 'design'] as const;

function FloatingSkillPolyhedra({
  activeCategory,
  reducedMotion,
}: {
  activeCategory: string;
  reducedMotion: boolean;
}) {
  const clusterRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const coreMatRef = useRef<ComponentRef<typeof MeshDistortMaterial>>(null);
  const wireMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const ringAMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const ringBMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const satRefs = useRef<Array<THREE.Mesh | null>>([]);
  const spinImpulseRef = useRef(0);

  const targetPrimary = useMemo(
    () => new THREE.Color((CATEGORY_COLORS[activeCategory] || CATEGORY_COLORS.all).primary),
    [activeCategory]
  );
  const targetSecondary = useMemo(
    () => new THREE.Color((CATEGORY_COLORS[activeCategory] || CATEGORY_COLORS.all).secondary),
    [activeCategory]
  );

  // Trigger a smooth kinetic spin burst whenever the selected discipline changes
  useEffect(() => {
    if (!reducedMotion) {
      spinImpulseRef.current = 2.6;
    }
  }, [activeCategory, reducedMotion]);

  const satellites = useMemo(() => {
    return DISCIPLINES.map((id, i) => {
      const angle = (i / DISCIPLINES.length) * Math.PI * 2;
      const radius = 2.08;
      return {
        id,
        position: [
          Math.cos(angle) * radius,
          Math.sin(angle * 2) * 0.55,
          Math.sin(angle) * radius,
        ] as [number, number, number],
        color: CATEGORY_COLORS[id].primary,
      };
    });
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    // Smoothly interpolate colors even when idle
    if (coreMatRef.current) {
      coreMatRef.current.emissive.lerp(targetPrimary, 0.08);
    }
    if (wireMatRef.current) {
      wireMatRef.current.color.lerp(targetPrimary, 0.08);
    }
    if (ringAMatRef.current) {
      ringAMatRef.current.color.lerp(targetSecondary, 0.08);
    }
    if (ringBMatRef.current) {
      ringBMatRef.current.color.lerp(targetPrimary, 0.08);
    }

    if (reducedMotion || !clusterRef.current) return;

    // Decay kinetic spin impulse back to steady rotation
    spinImpulseRef.current = THREE.MathUtils.lerp(spinImpulseRef.current, 0, 0.05);
    const spinSpeed = 0.24 + spinImpulseRef.current;

    clusterRef.current.rotation.y += dt * spinSpeed;
    clusterRef.current.rotation.x = THREE.MathUtils.lerp(
      clusterRef.current.rotation.x,
      state.pointer.y * 0.35 + 0.12,
      0.05
    );
    clusterRef.current.rotation.z = THREE.MathUtils.lerp(
      clusterRef.current.rotation.z,
      -state.pointer.x * 0.2,
      0.05
    );

    if (ringARef.current) {
      ringARef.current.rotation.z += dt * (0.2 + spinImpulseRef.current * 0.35);
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= dt * (0.16 + spinImpulseRef.current * 0.25);
    }

    // Highlight active discipline satellite
    satRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const isSelected = activeCategory === DISCIPLINES[idx];
      const targetScale = isSelected ? 1.55 : activeCategory === 'all' ? 1.0 : 0.72;
      mesh.scale.setScalar(THREE.MathUtils.lerp(mesh.scale.x, targetScale, 0.1));
      mesh.rotation.x += dt * (isSelected ? 1.4 : 0.5);
      mesh.rotation.y += dt * (isSelected ? 1.1 : 0.4);
    });
  });

  const initialColors = CATEGORY_COLORS[activeCategory] || CATEGORY_COLORS.all;

  return (
    <group ref={clusterRef}>
      <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={0.45} rotationIntensity={0.25}>
        <mesh>
          <dodecahedronGeometry args={[1.08, 1]} />
          <MeshDistortMaterial
            ref={coreMatRef}
            color="#0F172A"
            emissive={initialColors.primary}
            emissiveIntensity={0.45}
            metalness={0.82}
            roughness={0.2}
            distort={reducedMotion ? 0 : 0.16}
            speed={reducedMotion ? 0 : 1.8}
          />
        </mesh>
        <mesh scale={1.24}>
          <dodecahedronGeometry args={[1.08, 0]} />
          <meshBasicMaterial
            ref={wireMatRef}
            color={initialColors.primary}
            wireframe
            transparent
            opacity={0.36}
          />
        </mesh>
      </Float>

      {/* 6 Discipline constellation satellites */}
      {satellites.map((sat, idx) => (
        <mesh
          key={sat.id}
          ref={(el) => {
            satRefs.current[idx] = el;
          }}
          position={sat.position}
        >
          {idx % 2 === 0 ? (
            <octahedronGeometry args={[0.21, 0]} />
          ) : (
            <tetrahedronGeometry args={[0.23, 0]} />
          )}
          <meshStandardMaterial
            color={sat.color}
            emissive={sat.color}
            emissiveIntensity={activeCategory === sat.id ? 0.95 : 0.45}
            metalness={0.65}
            roughness={0.22}
          />
        </mesh>
      ))}

      {/* Dual tilted orbital rings */}
      <mesh ref={ringARef} rotation={[Math.PI / 2.5, 0.25, 0]}>
        <torusGeometry args={[2.08, 0.013, 12, 84]} />
        <meshBasicMaterial
          ref={ringAMatRef}
          color={initialColors.secondary}
          transparent
          opacity={0.36}
        />
      </mesh>
      <mesh ref={ringBRef} rotation={[-Math.PI / 3.1, -0.35, 0]}>
        <torusGeometry args={[1.68, 0.009, 10, 72]} />
        <meshBasicMaterial
          ref={ringBMatRef}
          color={initialColors.primary}
          transparent
          opacity={0.24}
        />
      </mesh>
    </group>
  );
}

function SkillsFallback({ activeCategory }: { activeCategory: string }) {
  const colors = CATEGORY_COLORS[activeCategory] || CATEGORY_COLORS.all;
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div
        className="animate-ambient flex h-44 w-44 items-center justify-center rounded-3xl border"
        style={{
          borderColor: `${colors.primary}55`,
          background: `radial-gradient(circle, ${colors.primary}22 0%, rgba(16,24,39,0.7) 75%)`,
        }}
      >
        <div
          className="h-20 w-20 rotate-45 rounded-xl border"
          style={{ borderColor: `${colors.secondary}88` }}
        />
      </div>
    </div>
  );
}

export default function SkillsClusterScene({ activeCategory }: { activeCategory: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef);
  const { webglSupported, prefersReducedMotion, isLowPower, dpr } = usePerformanceProfile();

  if (!webglSupported) {
    return <SkillsFallback activeCategory={activeCategory} />;
  }

  return (
    <WebGLErrorBoundary fallback={<SkillsFallback activeCategory={activeCategory} />}>
      <div ref={containerRef} className="h-full w-full" aria-hidden="true">
        <Canvas
          frameloop={inView && !prefersReducedMotion ? 'always' : 'demand'}
          dpr={dpr}
          camera={{ position: [0, 0, 5.5], fov: 44 }}
          gl={{ antialias: !isLowPower, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.5} />
          <directionalLight position={[4, 5, 4]} intensity={1.25} color="#F5F7FA" />
          <pointLight position={[-4, -2, 3]} intensity={1.4} color="#8B5CF6" />
          <pointLight position={[3, 3, 2]} intensity={0.9} color="#4D8DFF" />
          <FloatingSkillPolyhedra
            activeCategory={activeCategory}
            reducedMotion={prefersReducedMotion}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
