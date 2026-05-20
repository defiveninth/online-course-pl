"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html, Environment } from "@react-three/drei";
import * as THREE from "three";

function Annotation({
  position,
  label,
  active,
  onClick,
}: {
  position: [number, number, number];
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <Html position={position} center distanceFactor={10}>
      <button
        type="button"
        onClick={onClick}
        className={`pointer-events-auto whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold shadow-lg transition-all ${
          active
            ? "bg-green-600 text-white scale-110 ring-2 ring-green-300"
            : "bg-white/90 text-gray-700 hover:bg-green-100 hover:text-green-700"
        }`}
      >
        {label}
      </button>
    </Html>
  );
}

/* --- Sun with animated rays --- */
function Sun({ active }: { active: boolean }) {
  const glowRef = useRef<THREE.Mesh>(null);
  const raysRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (glowRef.current) {
      const s = 1 + Math.sin(t * 3) * 0.08;
      glowRef.current.scale.set(s, s, s);
    }
    if (raysRef.current) {
      raysRef.current.rotation.z = t * 0.3;
    }
  });

  return (
    <group position={[4, 4, -2]}>
      {/* Core */}
      <mesh>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#f59e0b"
          emissiveIntensity={active ? 2.5 : 1}
        />
      </mesh>
      {/* Inner glow */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color="#fde68a"
          transparent
          opacity={active ? 0.35 : 0.12}
        />
      </mesh>
      {/* Outer halo */}
      <mesh>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshStandardMaterial
          color="#fef3c7"
          transparent
          opacity={active ? 0.12 : 0.04}
        />
      </mesh>
      {/* Rotating rays */}
      {active && (
        <group ref={raysRef}>
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            return (
              <mesh
                key={`ray-${i}`}
                position={[
                  Math.cos(angle) * 1.3,
                  Math.sin(angle) * 1.3,
                  0,
                ]}
                rotation={[0, 0, angle]}
              >
                <boxGeometry args={[0.8, 0.04, 0.04]} />
                <meshStandardMaterial
                  color="#fbbf24"
                  emissive="#f59e0b"
                  emissiveIntensity={1.5}
                  transparent
                  opacity={0.6}
                />
              </mesh>
            );
          })}
        </group>
      )}
      {active && (
        <pointLight
          position={[0, 0, 0]}
          color="#fbbf24"
          intensity={4}
          distance={12}
        />
      )}
    </group>
  );
}

/* --- Light beam from sun to leaf --- */
function LightBeam({ active }: { active: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const particleCount = 30;

  const particles = useMemo(() => {
    return Array.from({ length: particleCount }).map(() => ({
      offset: Math.random(),
      speed: 0.3 + Math.random() * 0.3,
      spread: (Math.random() - 0.5) * 0.3,
    }));
  }, []);

  useFrame((state) => {
    if (!ref.current || !active) return;
    const t = state.clock.elapsedTime;
    ref.current.children.forEach((child, i) => {
      const mesh = child as THREE.Mesh;
      const p = particles[i];
      const progress = ((t * p.speed + p.offset) % 1);
      // Lerp from sun to leaf
      mesh.position.x = 4 - progress * 4.5 + p.spread;
      mesh.position.y = 4 - progress * 4 + p.spread;
      mesh.position.z = -2 + progress * 2;
      const scale = Math.sin(progress * Math.PI) * 0.12;
      mesh.scale.setScalar(Math.max(0.01, scale));
    });
  });

  if (!active) return null;

  return (
    <group ref={ref}>
      {particles.map((_, i) => (
        <mesh key={`photon-${i}`}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial
            color="#fde68a"
            emissive="#fbbf24"
            emissiveIntensity={2}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}

/* --- Leaf with realistic shape using custom geometry --- */
function Leaf({ activeStep }: { activeStep: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.03;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Leaf blade - main body (flattened ellipsoid) */}
      <mesh scale={[2.2, 0.08, 1.2]} rotation={[0.1, 0, 0.05]}>
        <sphereGeometry args={[1, 32, 16]} />
        <meshStandardMaterial
          color="#22c55e"
          roughness={0.6}
          transparent
          opacity={0.85}
          side={2}
        />
      </mesh>
      {/* Leaf surface texture layer */}
      <mesh scale={[2.25, 0.1, 1.22]} rotation={[0.1, 0, 0.05]}>
        <sphereGeometry args={[1, 32, 16]} />
        <meshStandardMaterial
          color="#16a34a"
          transparent
          opacity={0.2}
          wireframe
          side={2}
        />
      </mesh>

      {/* Main vein (midrib) */}
      <mesh position={[0, 0.08, 0]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.035, 3.8, 8, 16]} />
        <meshStandardMaterial
          color="#15803d"
          roughness={0.5}
          transparent
          opacity={0.7}
        />
      </mesh>
      {/* Side veins */}
      {[-1.2, -0.6, 0, 0.6, 1.2].map((xOff, i) => (
        <group key={`vein-group-${i}`}>
          <mesh
            position={[xOff, 0.08, 0.15]}
            rotation={[0, 0, 0.6]}
          >
            <capsuleGeometry args={[0.018, 0.9, 4, 8]} />
            <meshStandardMaterial
              color="#15803d"
              transparent
              opacity={0.5}
            />
          </mesh>
          <mesh
            position={[xOff, 0.08, -0.15]}
            rotation={[0, 0, -0.6]}
          >
            <capsuleGeometry args={[0.018, 0.9, 4, 8]} />
            <meshStandardMaterial
              color="#15803d"
              transparent
              opacity={0.5}
            />
          </mesh>
        </group>
      ))}

      {/* Stem (petiole) */}
      <mesh position={[-2.5, -0.1, 0]} rotation={[0, 0, Math.PI / 2 - 0.1]}>
        <capsuleGeometry args={[0.05, 1, 8, 8]} />
        <meshStandardMaterial color="#15803d" roughness={0.6} />
      </mesh>

      {/* Chloroplasts */}
      <Chloroplasts active={activeStep === 3} />

      {/* Stomata (bottom of leaf) */}
      <Stomata active={activeStep === 2} />

      {/* Leaf tip highlight */}
      <mesh position={[2.1, 0, 0]} scale={[0.3, 0.04, 0.15]}>
        <sphereGeometry args={[1, 12, 8]} />
        <meshStandardMaterial
          color="#4ade80"
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  );
}

/* --- Chloroplasts (visible inside the leaf) --- */
function Chloroplasts({ active }: { active: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const positions: [number, number, number][] = [
    [0.5, 0.05, 0.3],
    [-0.4, 0.05, -0.2],
    [0.1, 0.05, -0.5],
    [-0.8, 0.05, 0.4],
    [1, 0.05, -0.1],
    [-0.2, 0.05, 0.6],
    [0.7, 0.05, -0.4],
    [-1, 0.05, -0.3],
  ];

  useFrame((state) => {
    if (ref.current && active) {
      ref.current.children.forEach((child, i) => {
        const group = child as THREE.Group;
        group.position.y =
          positions[i][1] +
          Math.sin(state.clock.elapsedTime * 0.5 + i) * 0.02;
      });
    }
  });

  return (
    <group ref={ref}>
      {positions.map((pos, i) => (
        <group key={`chloro-${i}`} position={pos}>
          {/* Chloroplast body (lens-shaped) */}
          <mesh scale={[1, 0.4, 0.7]}>
            <sphereGeometry args={[0.15, 16, 12]} />
            <meshStandardMaterial
              color={active ? "#15803d" : "#22c55e"}
              emissive="#15803d"
              emissiveIntensity={active ? 0.6 : 0.1}
              transparent
              opacity={active ? 0.9 : 0.5}
            />
          </mesh>
          {/* Thylakoid stacks (grana) inside */}
          {active && (
            <>
              {[-0.04, 0, 0.04].map((yOff, gi) => (
                <mesh
                  key={`granum-${i}-${gi}`}
                  position={[0, yOff, 0]}
                  scale={[0.7, 1, 0.5]}
                >
                  <torusGeometry args={[0.06, 0.01, 6, 12]} />
                  <meshStandardMaterial
                    color="#065f46"
                    transparent
                    opacity={0.7}
                  />
                </mesh>
              ))}
            </>
          )}
        </group>
      ))}
    </group>
  );
}

/* --- Stomata on the underside of leaf --- */
function Stomata({ active }: { active: boolean }) {
  const positions: [number, number, number][] = [
    [-0.5, -0.1, 0.3],
    [0.3, -0.1, -0.4],
    [0.8, -0.1, 0.2],
    [-0.2, -0.1, -0.1],
    [-0.9, -0.1, -0.2],
  ];

  return (
    <group>
      {positions.map((pos, i) => (
        <group key={`stoma-${i}`} position={pos}>
          {/* Guard cells */}
          <mesh rotation={[Math.PI / 2, 0, i * 0.5]}>
            <torusGeometry
              args={[0.07, 0.02, 8, 16, active ? Math.PI * 1.4 : Math.PI * 1.8]}
            />
            <meshStandardMaterial
              color={active ? "#16a34a" : "#22c55e"}
              transparent
              opacity={active ? 0.9 : 0.4}
            />
          </mesh>
          {/* Stoma opening glow */}
          {active && (
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.04, 12]} />
              <meshStandardMaterial
                color="#86efac"
                emissive="#22c55e"
                emissiveIntensity={0.5}
                transparent
                opacity={0.6}
                side={2}
              />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}

/* --- Water particles rising from roots --- */
function WaterParticles({ active }: { active: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const count = 20;
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map(() => ({
        x: (Math.random() - 0.5) * 0.5,
        z: (Math.random() - 0.5) * 0.5,
        speed: 0.4 + Math.random() * 0.4,
        offset: Math.random(),
      })),
    []
  );

  useFrame((state) => {
    if (!ref.current || !active) return;
    const t = state.clock.elapsedTime;
    ref.current.children.forEach((child, i) => {
      const mesh = child as THREE.Mesh;
      const p = particles[i];
      const progress = ((t * p.speed + p.offset) % 1);
      mesh.position.x = -2.5 + p.x + progress * 2.5;
      mesh.position.y = -3 + progress * 3;
      mesh.position.z = p.z;
      const scale = Math.sin(progress * Math.PI) * 0.1;
      mesh.scale.setScalar(Math.max(0.01, scale));
      (mesh.material as THREE.MeshStandardMaterial).opacity =
        Math.sin(progress * Math.PI) * 0.9;
    });
  });

  if (!active) return null;

  return (
    <group ref={ref}>
      {particles.map((_, i) => (
        <mesh key={`water-${i}`}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial
            color="#3b82f6"
            emissive="#3b82f6"
            emissiveIntensity={0.4}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}

/* --- Root system --- */
function Roots({ active }: { active: boolean }) {
  return (
    <group position={[-2.5, -2.5, 0]}>
      {/* Main root */}
      <mesh rotation={[0, 0, 0.1]}>
        <capsuleGeometry args={[0.06, 1.5, 8, 8]} />
        <meshStandardMaterial
          color="#92400e"
          transparent
          opacity={active ? 0.8 : 0.5}
        />
      </mesh>
      {/* Side roots */}
      {[
        { pos: [0.2, -0.3, 0.1] as [number, number, number], rot: 0.5 },
        { pos: [-0.15, -0.5, -0.1] as [number, number, number], rot: -0.4 },
        { pos: [0.1, -0.7, 0] as [number, number, number], rot: 0.3 },
      ].map((r, i) => (
        <mesh
          key={`root-${i}`}
          position={r.pos}
          rotation={[0, 0, r.rot]}
        >
          <capsuleGeometry args={[0.03, 0.6, 6, 6]} />
          <meshStandardMaterial
            color="#78350f"
            transparent
            opacity={active ? 0.7 : 0.4}
          />
        </mesh>
      ))}
      {/* Soil line */}
      <mesh position={[1.5, 0.6, 0]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.01, 6, 4, 4]} />
        <meshStandardMaterial
          color="#92400e"
          transparent
          opacity={0.3}
        />
      </mesh>
    </group>
  );
}

/* --- CO2 molecules floating in --- */
function CO2Molecules({ active }: { active: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const count = 12;
  const molecules = useMemo(
    () =>
      Array.from({ length: count }).map(() => ({
        y: (Math.random() - 0.5) * 1.5,
        z: (Math.random() - 0.5) * 1,
        speed: 0.2 + Math.random() * 0.25,
        offset: Math.random(),
      })),
    []
  );

  useFrame((state) => {
    if (!ref.current || !active) return;
    const t = state.clock.elapsedTime;
    ref.current.children.forEach((child, i) => {
      const group = child as THREE.Group;
      const m = molecules[i];
      const progress = ((t * m.speed + m.offset) % 1);
      group.position.x = -5 + progress * 5;
      group.position.y = m.y + Math.sin(t + i) * 0.1;
      group.position.z = 1 + m.z;
      const scale = Math.sin(progress * Math.PI) * 0.6 + 0.4;
      group.scale.setScalar(scale);
    });
  });

  if (!active) return null;

  return (
    <group ref={ref}>
      {molecules.map((_, i) => (
        <group key={`co2-${i}`}>
          {/* Carbon atom */}
          <mesh>
            <sphereGeometry args={[0.07, 10, 10]} />
            <meshStandardMaterial color="#6b7280" transparent opacity={0.8} />
          </mesh>
          {/* Oxygen atoms */}
          <mesh position={[0.12, 0, 0]}>
            <sphereGeometry args={[0.055, 10, 10]} />
            <meshStandardMaterial color="#ef4444" transparent opacity={0.7} />
          </mesh>
          <mesh position={[-0.12, 0, 0]}>
            <sphereGeometry args={[0.055, 10, 10]} />
            <meshStandardMaterial color="#ef4444" transparent opacity={0.7} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* --- O2 bubbles floating up --- */
function O2Bubbles({ active }: { active: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const count = 15;
  const bubbles = useMemo(
    () =>
      Array.from({ length: count }).map(() => ({
        x: (Math.random() - 0.5) * 2,
        z: (Math.random() - 0.5) * 1.5,
        speed: 0.15 + Math.random() * 0.2,
        offset: Math.random(),
        size: 0.04 + Math.random() * 0.04,
      })),
    []
  );

  useFrame((state) => {
    if (!ref.current || !active) return;
    const t = state.clock.elapsedTime;
    ref.current.children.forEach((child, i) => {
      const mesh = child as THREE.Mesh;
      const b = bubbles[i];
      const progress = ((t * b.speed + b.offset) % 1);
      mesh.position.x = b.x + Math.sin(t * 0.5 + i) * 0.15;
      mesh.position.y = 0.3 + progress * 4;
      mesh.position.z = b.z;
      (mesh.material as THREE.MeshStandardMaterial).opacity =
        (1 - progress) * 0.7;
    });
  });

  if (!active) return null;

  return (
    <group ref={ref}>
      {bubbles.map((b, i) => (
        <mesh key={`o2-${i}`}>
          <sphereGeometry args={[b.size, 12, 12]} />
          <meshStandardMaterial
            color="#22d3ee"
            transparent
            opacity={0.6}
            emissive="#22d3ee"
            emissiveIntensity={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}

/* --- Glucose molecules forming --- */
function GlucoseMolecule({ active }: { active: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current && active) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.5;
      const s = 0.8 + Math.sin(state.clock.elapsedTime) * 0.15;
      ref.current.scale.setScalar(s);
    }
  });

  if (!active) return null;

  return (
    <group ref={ref} position={[0.5, 0.5, 0]}>
      {/* Hexagonal ring */}
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        const nextAngle = ((i + 1) / 6) * Math.PI * 2;
        const x1 = Math.cos(angle) * 0.2;
        const z1 = Math.sin(angle) * 0.2;
        const x2 = Math.cos(nextAngle) * 0.2;
        const z2 = Math.sin(nextAngle) * 0.2;
        return (
          <group key={`glucose-${i}`}>
            <mesh position={[x1, 0, z1]}>
              <sphereGeometry args={[0.04, 8, 8]} />
              <meshStandardMaterial
                color="#f59e0b"
                emissive="#f59e0b"
                emissiveIntensity={0.5}
              />
            </mesh>
            <mesh
              position={[(x1 + x2) / 2, 0, (z1 + z2) / 2]}
              rotation={[0, -angle - Math.PI / 6, 0]}
            >
              <boxGeometry args={[0.2, 0.015, 0.015]} />
              <meshStandardMaterial
                color="#d97706"
                transparent
                opacity={0.7}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/* --- Calvin Cycle visualization --- */
function CalvinCycle({ active }: { active: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current && active) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  if (!active) return null;

  return (
    <group ref={ref} position={[0, 0, 0]}>
      {/* Cycle ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.8, 0.02, 8, 32]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={0.5}
          transparent
          opacity={0.6}
        />
      </mesh>
      {/* Cycle steps */}
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        return (
          <mesh
            key={`cycle-${i}`}
            position={[
              Math.cos(angle) * 0.8,
              0,
              Math.sin(angle) * 0.8,
            ]}
          >
            <sphereGeometry args={[0.06, 10, 10]} />
            <meshStandardMaterial
              color="#c084fc"
              emissive="#a855f7"
              emissiveIntensity={0.3}
            />
          </mesh>
        );
      })}
    </group>
  );
}

/* --- Main Scene --- */
function PhotosynthesisScene({
  activeStep,
  onAnnotationClick,
}: {
  activeStep: number;
  onAnnotationClick: (step: number) => void;
}) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 3]} intensity={0.7} castShadow />
      <directionalLight position={[-2, -1, -2]} intensity={0.2} />

      <Sun active={activeStep === 0} />
      <LightBeam active={activeStep === 0} />
      <Leaf activeStep={activeStep} />
      <Roots active={activeStep === 1} />
      <WaterParticles active={activeStep === 1} />
      <CO2Molecules active={activeStep === 2} />
      <CalvinCycle active={activeStep === 4} />
      <GlucoseMolecule active={activeStep === 4 || activeStep === 5} />
      <O2Bubbles active={activeStep >= 3} />

      <Annotation
        position={[4, 5.5, -2]}
        label="Жарық"
        active={activeStep === 0}
        onClick={() => onAnnotationClick(0)}
      />
      <Annotation
        position={[-2.5, -2.5, 0]}
        label="H2O"
        active={activeStep === 1}
        onClick={() => onAnnotationClick(1)}
      />
      <Annotation
        position={[-3.5, 0.5, 1]}
        label="CO2"
        active={activeStep === 2}
        onClick={() => onAnnotationClick(2)}
      />
      <Annotation
        position={[0.8, 0.8, 0.8]}
        label="Хлоропласт"
        active={activeStep === 3}
        onClick={() => onAnnotationClick(3)}
      />
      <Annotation
        position={[0, -0.6, 0]}
        label="Кальвин циклы"
        active={activeStep === 4}
        onClick={() => onAnnotationClick(4)}
      />
      <Annotation
        position={[1.5, 3.5, 0.5]}
        label="O2"
        active={activeStep >= 5}
        onClick={() => onAnnotationClick(5)}
      />

      <OrbitControls
        enableZoom
        enablePan={false}
        minDistance={4}
        maxDistance={15}
        autoRotate
        autoRotateSpeed={0.25}
      />
      <Environment preset="dawn" />
    </>
  );
}

export function Photosynthesis3D({
  activeStep,
  onAnnotationClick,
}: {
  activeStep: number;
  onAnnotationClick: (step: number) => void;
}) {
  return (
    <div className="relative h-full w-full">
      <Canvas
        camera={{ position: [0, 2, 9], fov: 45 }}
        style={{ background: "transparent" }}
      >
        <PhotosynthesisScene
          activeStep={activeStep}
          onAnnotationClick={onAnnotationClick}
        />
      </Canvas>
    </div>
  );
}
