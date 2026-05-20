"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html, Environment } from "@react-three/drei";
import * as THREE from "three";

interface AnnotationProps {
  position: [number, number, number];
  label: string;
  active: boolean;
  onClick: () => void;
}

function Annotation({ position, label, active, onClick }: AnnotationProps) {
  return (
    <Html position={position} center distanceFactor={8}>
      <button
        type="button"
        onClick={onClick}
        className={`pointer-events-auto whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold shadow-lg transition-all ${
          active
            ? "bg-emerald-600 text-white scale-110 ring-2 ring-emerald-300"
            : "bg-white/90 text-gray-700 hover:bg-emerald-100 hover:text-emerald-700"
        }`}
      >
        {label}
      </button>
    </Html>
  );
}

/* --- Cytoplasm gel with internal particles --- */
function Cytoplasm() {
  const ref = useRef<THREE.Points>(null);
  const count = 200;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Random points inside sphere radius ~2.7
      const r = 2.7 * Math.cbrt(Math.random());
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.02;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#a7f3d0"
        size={0.035}
        transparent
        opacity={0.5}
        sizeAttenuation
      />
    </points>
  );
}

/* --- Cell Membrane with double-layer effect --- */
function CellMembrane({ active }: { active: boolean }) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (outerRef.current) outerRef.current.rotation.y += delta * 0.08;
    if (innerRef.current) innerRef.current.rotation.y -= delta * 0.04;
  });

  return (
    <group>
      {/* Outer membrane */}
      <mesh ref={outerRef}>
        <sphereGeometry args={[3, 64, 64]} />
        <meshPhysicalMaterial
          color={active ? "#34d399" : "#6ee7b7"}
          transparent
          opacity={active ? 0.22 : 0.1}
          roughness={0.05}
          transmission={0.7}
          thickness={0.3}
          side={2}
          envMapIntensity={0.5}
        />
      </mesh>
      {/* Inner phospholipid layer */}
      <mesh ref={innerRef}>
        <sphereGeometry args={[2.85, 48, 48]} />
        <meshPhysicalMaterial
          color={active ? "#10b981" : "#a7f3d0"}
          transparent
          opacity={active ? 0.15 : 0.06}
          roughness={0.2}
          wireframe
          side={2}
        />
      </mesh>
      {/* Membrane proteins (small bumps on surface) */}
      {active &&
        Array.from({ length: 12 }).map((_, i) => {
          const phi = Math.acos(2 * (i / 12) - 1);
          const theta = i * 2.4;
          const x = 3 * Math.sin(phi) * Math.cos(theta);
          const y = 3 * Math.sin(phi) * Math.sin(theta);
          const z = 3 * Math.cos(phi);
          return (
            <mesh key={`protein-${i}`} position={[x, y, z]}>
              <sphereGeometry args={[0.1, 12, 12]} />
              <meshStandardMaterial
                color="#059669"
                transparent
                opacity={0.7}
              />
            </mesh>
          );
        })}
    </group>
  );
}

/* --- Nucleus with nuclear pores & chromatin --- */
function Nucleus({ active }: { active: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const chromatinRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12;
      groupRef.current.rotation.x += delta * 0.03;
    }
    if (chromatinRef.current) {
      chromatinRef.current.rotation.z += delta * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.15, 0]}>
      {/* Nuclear envelope */}
      <mesh>
        <sphereGeometry args={[1.15, 48, 48]} />
        <meshPhysicalMaterial
          color={active ? "#059669" : "#10b981"}
          transparent
          opacity={active ? 0.5 : 0.3}
          roughness={0.2}
          envMapIntensity={0.3}
        />
      </mesh>
      {/* Nuclear pores */}
      {active &&
        Array.from({ length: 8 }).map((_, i) => {
          const phi = Math.acos(2 * (i / 8) - 1);
          const theta = i * 2.4 + 1;
          const x = 1.18 * Math.sin(phi) * Math.cos(theta);
          const y = 1.18 * Math.sin(phi) * Math.sin(theta);
          const z = 1.18 * Math.cos(phi);
          return (
            <mesh key={`pore-${i}`} position={[x, y, z]}>
              <torusGeometry args={[0.06, 0.02, 8, 16]} />
              <meshStandardMaterial color="#047857" />
            </mesh>
          );
        })}
      {/* Nucleolus (dense inner body) */}
      <mesh position={[0.15, 0.08, 0.2]}>
        <sphereGeometry args={[0.38, 32, 32]} />
        <meshStandardMaterial
          color={active ? "#047857" : "#065f46"}
          transparent
          opacity={active ? 0.9 : 0.6}
          roughness={0.5}
        />
      </mesh>
      {/* Chromatin strands */}
      <group ref={chromatinRef}>
        {[
          { start: [-0.3, -0.2, 0], end: [0.4, 0.3, -0.3] },
          { start: [0.2, -0.4, 0.2], end: [-0.2, 0.4, 0.1] },
          { start: [-0.1, 0.1, -0.4], end: [0.3, -0.3, 0.3] },
        ].map((strand, i) => (
          <mesh
            key={`chromatin-${i}`}
            position={[
              (strand.start[0] + strand.end[0]) / 2,
              (strand.start[1] + strand.end[1]) / 2,
              (strand.start[2] + strand.end[2]) / 2,
            ]}
            rotation={[i * 1.1, i * 0.8, i * 0.5]}
          >
            <capsuleGeometry args={[0.04, 0.5, 8, 8]} />
            <meshStandardMaterial
              color="#065f46"
              transparent
              opacity={active ? 0.7 : 0.3}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* --- Mitochondria with cristae --- */
function Mitochondria({ active }: { active: boolean }) {
  const positions: [number, number, number][] = [
    [1.8, 0.5, 1],
    [-1.5, -0.8, 1.5],
    [0.5, -1.5, -1.8],
    [-1, 1.2, -1.5],
    [1.2, -0.3, -1.2],
  ];
  return (
    <>
      {positions.map((pos, i) => (
        <MitochondrionUnit
          key={`mito-${i}`}
          position={pos}
          active={active}
          index={i}
        />
      ))}
    </>
  );
}

function MitochondrionUnit({
  position,
  active,
  index,
}: {
  position: [number, number, number];
  active: boolean;
  index: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y =
        position[1] +
        Math.sin(state.clock.elapsedTime * 0.8 + index) * 0.12;
    }
  });
  return (
    <group
      ref={ref}
      position={position}
      rotation={[0, index * 1.2, index * 0.5]}
    >
      {/* Outer membrane */}
      <mesh>
        <capsuleGeometry args={[0.22, 0.55, 16, 16]} />
        <meshStandardMaterial
          color={active ? "#ef4444" : "#f87171"}
          transparent
          opacity={active ? 0.75 : 0.4}
          roughness={0.35}
        />
      </mesh>
      {/* Cristae (inner folds) */}
      {active && (
        <>
          {[-0.12, 0, 0.12].map((offset, ci) => (
            <mesh
              key={`crista-${index}-${ci}`}
              position={[0, offset, 0]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <torusGeometry args={[0.12, 0.015, 8, 16, Math.PI]} />
              <meshStandardMaterial
                color="#dc2626"
                transparent
                opacity={0.6}
              />
            </mesh>
          ))}
        </>
      )}
      {/* Inner glow */}
      {active && (
        <pointLight
          position={[0, 0, 0]}
          color="#ef4444"
          intensity={0.3}
          distance={1}
        />
      )}
    </group>
  );
}

/* --- Endoplasmic Reticulum with ribosomes on rough ER --- */
function EndoplasmicReticulum({ active }: { active: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.04;
  });
  return (
    <group ref={ref}>
      {Array.from({ length: 7 }).map((_, i) => {
        const angle = (i / 7) * Math.PI * 2;
        const r = 1.3 + (i % 2) * 0.4;
        const x = Math.sin(angle) * r;
        const z = Math.cos(angle) * r;
        return (
          <group key={`er-${i}`}>
            <mesh
              position={[x, -0.3 + i * 0.1, z]}
              rotation={[0, angle, 0]}
            >
              <torusGeometry args={[0.35, 0.06, 8, 24]} />
              <meshStandardMaterial
                color={active ? "#2dd4bf" : "#5eead4"}
                transparent
                opacity={active ? 0.65 : 0.3}
              />
            </mesh>
            {/* Ribosomes on rough ER (first 4 only) */}
            {active &&
              i < 4 &&
              [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].map(
                (ribAngle, ri) => {
                  const rx = x + Math.sin(ribAngle) * 0.35;
                  const rz = z + Math.cos(ribAngle) * 0.35;
                  return (
                    <mesh
                      key={`er-ribo-${i}-${ri}`}
                      position={[rx, -0.3 + i * 0.1, rz]}
                    >
                      <sphereGeometry args={[0.035, 8, 8]} />
                      <meshStandardMaterial
                        color="#0d9488"
                        transparent
                        opacity={0.8}
                      />
                    </mesh>
                  );
                }
              )}
          </group>
        );
      })}
    </group>
  );
}

/* --- Golgi Apparatus with vesicle budding animation --- */
function GolgiApparatus({ active }: { active: boolean }) {
  const vesicleRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (vesicleRef.current && active) {
      const t = state.clock.elapsedTime;
      vesicleRef.current.children.forEach((child, i) => {
        const mesh = child as THREE.Mesh;
        const progress = ((t * 0.5 + i * 0.3) % 1);
        mesh.position.x = 0.4 + progress * 0.8;
        mesh.position.y = Math.sin(progress * Math.PI) * 0.3;
        mesh.scale.setScalar(1 - progress * 0.5);
      });
    }
  });

  return (
    <group position={[-1.8, -1, -0.5]} rotation={[0.3, 0.5, 0]}>
      {/* Cisternae stacks */}
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={`golgi-${i}`} position={[0, i * 0.16, 0]}>
          <torusGeometry
            args={[0.4 - i * 0.03, 0.055, 8, 32, Math.PI * 1.6]}
          />
          <meshStandardMaterial
            color={
              active
                ? i < 2
                  ? "#f59e0b"
                  : "#d97706"
                : "#fbbf24"
            }
            transparent
            opacity={active ? 0.8 : 0.4}
            roughness={0.3}
          />
        </mesh>
      ))}
      {/* Vesicle budding */}
      <group ref={vesicleRef}>
        {Array.from({ length: 3 }).map((_, i) => (
          <mesh key={`vesicle-${i}`} position={[0.5, 0.1 * i, 0]}>
            <sphereGeometry args={[0.06, 12, 12]} />
            <meshStandardMaterial
              color="#f59e0b"
              transparent
              opacity={active ? 0.8 : 0.3}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* --- Ribosomes scattered in cytoplasm --- */
function Ribosomes({ active }: { active: boolean }) {
  const positions = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < 14; i++) {
      const r = 1.5 + Math.random() * 1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pts.push([
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi),
      ]);
    }
    return pts;
  }, []);

  return (
    <>
      {positions.map((pos, i) => (
        <group key={`ribo-group-${i}`} position={pos}>
          {/* Large subunit */}
          <mesh position={[0, 0.02, 0]}>
            <sphereGeometry args={[active ? 0.09 : 0.06, 10, 10]} />
            <meshStandardMaterial
              color={active ? "#064e3b" : "#047857"}
              transparent
              opacity={active ? 0.85 : 0.4}
            />
          </mesh>
          {/* Small subunit */}
          <mesh position={[0, -0.04, 0]}>
            <sphereGeometry args={[active ? 0.065 : 0.04, 10, 10]} />
            <meshStandardMaterial
              color={active ? "#065f46" : "#059669"}
              transparent
              opacity={active ? 0.75 : 0.35}
            />
          </mesh>
        </group>
      ))}
    </>
  );
}

/* --- Lysosomes --- */
function Lysosomes({ active }: { active: boolean }) {
  const positions: [number, number, number][] = [
    [2, 0, -0.5],
    [-0.5, 1.8, 0.8],
    [0.8, -1, 2],
  ];
  const refs = positions.map(() => useRef<THREE.Mesh>(null));
  return (
    <>
      {positions.map((pos, i) => (
        <LysosomeUnit key={`lyso-${i}`} position={pos} active={active} index={i} ref={refs[i]} />
      ))}
    </>
  );
}

function LysosomeUnit({
  position,
  active,
  index,
  ref
}: {
  position: [number, number, number];
  active: boolean;
  index: number;
  ref: React.MutableRefObject<THREE.Mesh | null>;
}) {
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y =
        position[1] +
        Math.sin(state.clock.elapsedTime * 0.6 + index * 2) * 0.08;
    }
  });
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.22, 16, 16]} />
      <meshStandardMaterial
        color={active ? "#8b5cf6" : "#a78bfa"}
        transparent
        opacity={active ? 0.8 : 0.35}
        roughness={0.4}
      />
      {active && (
        <mesh>
          <sphereGeometry args={[0.26, 16, 16]} />
          <meshStandardMaterial
            color="#8b5cf6"
            transparent
            opacity={0.15}
            wireframe
          />
        </mesh>
      )}
    </mesh>
  );
}

/* --- Vacuole (large, fluid-filled) --- */
function Vacuole({ active }: { active: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.03;
      ref.current.scale.set(s, s * 0.9, s);
    }
  });
  return (
    <mesh ref={ref} position={[1, 0.8, -0.8]}>
      <sphereGeometry args={[0.6, 24, 24]} />
      <meshPhysicalMaterial
        color={active ? "#3b82f6" : "#93c5fd"}
        transparent
        opacity={active ? 0.4 : 0.15}
        roughness={0.05}
        transmission={active ? 0.5 : 0.3}
        thickness={0.2}
      />
    </mesh>
  );
}

/* --- Main Cell Scene --- */
function CellScene({
  activeStep,
  onAnnotationClick,
}: {
  activeStep: number;
  onAnnotationClick: (step: number) => void;
}) {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 5, 5]} intensity={0.85} castShadow />
      <directionalLight position={[-3, -2, -3]} intensity={0.25} />
      <pointLight position={[0, 0, 0]} intensity={0.15} color="#a7f3d0" />

      <Cytoplasm />
      <CellMembrane active={activeStep === 0} />
      <Nucleus active={activeStep === 1} />
      <Mitochondria active={activeStep === 2} />
      <EndoplasmicReticulum active={activeStep === 3} />
      <GolgiApparatus active={activeStep === 4} />
      <Ribosomes active={activeStep === 5} />
      <Lysosomes active={activeStep === 6} />
      <Vacuole active={activeStep === 7} />

      <Annotation
        position={[0, 3.4, 0]}
        label="Мембрана"
        active={activeStep === 0}
        onClick={() => onAnnotationClick(0)}
      />
      <Annotation
        position={[0.5, 1.6, 0]}
        label="Ядро"
        active={activeStep === 1}
        onClick={() => onAnnotationClick(1)}
      />
      <Annotation
        position={[2.2, 0.5, 1.2]}
        label="Митохондрия"
        active={activeStep === 2}
        onClick={() => onAnnotationClick(2)}
      />
      <Annotation
        position={[-1.6, -0.3, 1.6]}
        label="ЭПТ"
        active={activeStep === 3}
        onClick={() => onAnnotationClick(3)}
      />
      <Annotation
        position={[-2.2, -1.2, -0.5]}
        label="Гольджи"
        active={activeStep === 4}
        onClick={() => onAnnotationClick(4)}
      />
      <Annotation
        position={[1.8, 1.8, 0.5]}
        label="Рибосома"
        active={activeStep === 5}
        onClick={() => onAnnotationClick(5)}
      />
      <Annotation
        position={[2, 0, -0.5]}
        label="Лизосомы"
        active={activeStep === 6}
        onClick={() => onAnnotationClick(6)}
      />
      <Annotation
        position={[1, 0.8, -0.8]}
        label="Вакуола"
        active={activeStep === 7}
        onClick={() => onAnnotationClick(7)}
      />

      <OrbitControls
        enableZoom
        enablePan={false}
        minDistance={4}
        maxDistance={12}
        autoRotate
        autoRotateSpeed={0.4}
      />
      <Environment preset="studio" />
    </>
  );
}

export function Cell3D({
  activeStep,
  onAnnotationClick,
}: {
  activeStep: number;
  onAnnotationClick: (step: number) => void;
}) {
  return (
    <div className="relative h-full w-full">
      <Canvas
        camera={{ position: [0, 2, 7], fov: 45 }}
        style={{ background: "transparent" }}
      >
        <CellScene
          activeStep={activeStep}
          onAnnotationClick={onAnnotationClick}
        />
      </Canvas>
    </div>
  );
}
