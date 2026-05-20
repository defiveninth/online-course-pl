"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html, Environment, Text } from "@react-three/drei";
import type * as THREE from "three";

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
        className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold shadow-lg transition-all ${
          active
            ? "bg-sky-600 text-white scale-110"
            : "bg-white/90 text-gray-700 hover:bg-sky-100 hover:text-sky-700"
        }`}
      >
        {label}
      </button>
    </Html>
  );
}

const BASE_PAIR_COLORS: [string, string][] = [
  ["#10b981", "#ef4444"], // A-T green-red
  ["#f59e0b", "#14b8a6"], // G-C amber-teal
  ["#ef4444", "#10b981"], // T-A
  ["#14b8a6", "#f59e0b"], // C-G
];

const LABELS = ["A", "T", "G", "C"];

function DnaHelix({ activeStep }: { activeStep: number }) {
  const groupRef = useRef<THREE.Group>(null);

  const basePairs = useMemo(() => {
    return Array.from({ length: 24 }).map((_, i) => {
      const y = -6 + i * 0.52;
      const phase = i * 0.55;
      const [c1, c2] = BASE_PAIR_COLORS[i % 4];
      return { y, phase, c1, c2, label: LABELS[i % 4] };
    });
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {basePairs.map((bp, i) => {
        const x1 = Math.sin(bp.phase) * 1.2;
        const z1 = Math.cos(bp.phase) * 1.2;
        const x2 = -x1;
        const z2 = -z1;
        const isHighlightNucleotide = activeStep === 1;
        const isHighlightPair = activeStep === 2 && (i % 4 === 0 || i % 4 === 1);
        const isReplication = activeStep === 5 && i < 12;

        return (
          <group key={`bp-${i}`}>
            {/* Connector bar */}
            <mesh position={[0, bp.y, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 2.4, 8]} />
              <meshStandardMaterial
                color={isHighlightPair ? "#8b5cf6" : "#d1d5db"}
                transparent
                opacity={isHighlightPair ? 0.8 : 0.3}
              />
              {/* Rotate to connect the two points */}
              <group
                rotation={[
                  0,
                  0,
                  Math.atan2(z1 - z2, x1 - x2) + Math.PI / 2,
                ]}
              />
            </mesh>

            {/* Left nucleotide */}
            <mesh position={[x1, bp.y, z1]}>
              <sphereGeometry
                args={[isHighlightNucleotide ? 0.18 : 0.13, 16, 16]}
              />
              <meshStandardMaterial
                color={isReplication ? "#8b5cf6" : bp.c1}
                emissive={isReplication ? "#8b5cf6" : bp.c1}
                emissiveIntensity={
                  isHighlightNucleotide || isReplication ? 0.4 : 0.1
                }
              />
            </mesh>

            {/* Right nucleotide */}
            <mesh position={[x2, bp.y, z2]}>
              <sphereGeometry
                args={[isHighlightNucleotide ? 0.18 : 0.13, 16, 16]}
              />
              <meshStandardMaterial
                color={isReplication ? "#8b5cf6" : bp.c2}
                emissive={isReplication ? "#8b5cf6" : bp.c2}
                emissiveIntensity={
                  isHighlightNucleotide || isReplication ? 0.4 : 0.1
                }
              />
            </mesh>

            {/* Labels for nucleotide step */}
            {activeStep === 1 && i % 3 === 0 && (
              <>
                <Text
                  position={[x1 + 0.3, bp.y, z1 + 0.3]}
                  fontSize={0.15}
                  color={bp.c1}
                  anchorX="center"
                  anchorY="middle"
                  font="/fonts/Geist-Bold.ttf"
                >
                  {bp.label}
                </Text>
              </>
            )}
          </group>
        );
      })}

      {/* Backbone strand 1 */}
      {basePairs.map((bp, i) => {
        if (i === basePairs.length - 1) return null;
        const x1 = Math.sin(bp.phase) * 1.2;
        const z1 = Math.cos(bp.phase) * 1.2;
        const next = basePairs[i + 1];
        const x1n = Math.sin(next.phase) * 1.2;
        const z1n = Math.cos(next.phase) * 1.2;

        return (
          <mesh
            key={`bb1-${i}`}
            position={[(x1 + x1n) / 2, (bp.y + next.y) / 2, (z1 + z1n) / 2]}
          >
            <cylinderGeometry args={[0.04, 0.04, 0.6, 8]} />
            <meshStandardMaterial
              color={activeStep === 0 ? "#10b981" : "#6ee7b7"}
              transparent
              opacity={activeStep === 0 ? 0.8 : 0.4}
            />
          </mesh>
        );
      })}

      {/* Backbone strand 2 */}
      {basePairs.map((bp, i) => {
        if (i === basePairs.length - 1) return null;
        const x2 = -Math.sin(bp.phase) * 1.2;
        const z2 = -Math.cos(bp.phase) * 1.2;
        const next = basePairs[i + 1];
        const x2n = -Math.sin(next.phase) * 1.2;
        const z2n = -Math.cos(next.phase) * 1.2;

        return (
          <mesh
            key={`bb2-${i}`}
            position={[(x2 + x2n) / 2, (bp.y + next.y) / 2, (z2 + z2n) / 2]}
          >
            <cylinderGeometry args={[0.04, 0.04, 0.6, 8]} />
            <meshStandardMaterial
              color={activeStep === 0 ? "#14b8a6" : "#5eead4"}
              transparent
              opacity={activeStep === 0 ? 0.8 : 0.4}
            />
          </mesh>
        );
      })}

      {/* Replication fork line */}
      {activeStep === 5 && (
        <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.01, 0.01, 3, 8]} />
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#8b5cf6"
            emissiveIntensity={1}
            transparent
            opacity={0.7}
          />
        </mesh>
      )}
    </group>
  );
}

function DnaScene({
  activeStep,
  onAnnotationClick,
}: {
  activeStep: number;
  onAnnotationClick: (step: number) => void;
}) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={0.7} />
      <directionalLight position={[-3, 3, -3]} intensity={0.3} />

      <DnaHelix activeStep={activeStep} />

      <Annotation
        position={[2, 4, 0]}
        label="Қос спираль"
        active={activeStep === 0}
        onClick={() => onAnnotationClick(0)}
      />
      <Annotation
        position={[-2, 2, 0]}
        label="Нуклеотидтер"
        active={activeStep === 1}
        onClick={() => onAnnotationClick(1)}
      />
      <Annotation
        position={[2, 0, 0]}
        label="Жұптасу"
        active={activeStep === 2}
        onClick={() => onAnnotationClick(2)}
      />
      <Annotation
        position={[-2, -1, 0]}
        label="Ген"
        active={activeStep === 3}
        onClick={() => onAnnotationClick(3)}
      />
      <Annotation
        position={[2, -3, 0]}
        label="Ген. код"
        active={activeStep === 4}
        onClick={() => onAnnotationClick(4)}
      />
      <Annotation
        position={[-2, -5, 0]}
        label="Репликация"
        active={activeStep === 5}
        onClick={() => onAnnotationClick(5)}
      />

      <OrbitControls
        enableZoom
        enablePan={false}
        minDistance={5}
        maxDistance={15}
        autoRotate
        autoRotateSpeed={0.3}
      />
      <Environment preset="studio" />
    </>
  );
}

export function Dna3D({
  activeStep,
  onAnnotationClick,
}: {
  activeStep: number;
  onAnnotationClick: (step: number) => void;
}) {
  return (
    <div className="relative h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        style={{ background: "transparent" }}
      >
        <DnaScene activeStep={activeStep} onAnnotationClick={onAnnotationClick} />
      </Canvas>
    </div>
  );
}
