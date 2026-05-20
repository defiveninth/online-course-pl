"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html, Environment } from "@react-three/drei";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/*  Annotation                                                         */
/* ------------------------------------------------------------------ */
interface AnnotationProps {
  position: [number, number, number];
  label: string;
  description?: string;
  active: boolean;
  onClick: () => void;
}

function Annotation({
  position,
  label,
  description,
  active,
  onClick,
}: AnnotationProps) {
  return (
    <Html position={position} center distanceFactor={8}>
      <button
        type="button"
        onClick={onClick}
        className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold shadow-lg transition-all border-2 ${
          active
            ? "bg-rose-600 text-white scale-110 border-rose-400"
            : "bg-white/95 text-gray-700 hover:bg-rose-50 hover:text-rose-700 border-transparent hover:border-rose-300"
        }`}
      >
        <span className="flex items-center gap-1">
          <span
            className={`inline-block h-2 w-2 rounded-full ${active ? "bg-white animate-pulse" : "bg-rose-400"}`}
          />
          {label}
        </span>
        {active && description && (
          <span className="block mt-1 text-[10px] font-normal max-w-[140px] text-rose-100">
            {description}
          </span>
        )}
      </button>
    </Html>
  );
}

/* ------------------------------------------------------------------ */
/*  Heart outer shell – parametric heart shape via ExtrudeGeometry      */
/* ------------------------------------------------------------------ */
function HeartShell({ opacity = 0.2 }: { opacity?: number }) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(0, -0.6, -1.1, -1.2, -1.5, -0.4);
    shape.bezierCurveTo(-2, 0.5, -1.2, 1.5, 0, 2.2);
    shape.bezierCurveTo(1.2, 1.5, 2, 0.5, 1.5, -0.4);
    shape.bezierCurveTo(1.1, -1.2, 0, -0.6, 0, 0);

    const extrudeSettings = {
      depth: 1.2,
      bevelEnabled: true,
      bevelSegments: 12,
      steps: 2,
      bevelSize: 0.35,
      bevelThickness: 0.35,
    };
    const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geo.center();
    return geo;
  }, []);

  return (
    <mesh geometry={geometry} rotation={[0, 0, Math.PI]}>
      <meshPhysicalMaterial
        color="#e88"
        transparent
        opacity={opacity}
        roughness={0.3}
        metalness={0.05}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/*  Muscle fibre lines on surface                                       */
/* ------------------------------------------------------------------ */
function MuscleFibres() {
  const fibres = useMemo(() => {
    const lines: { points: THREE.Vector3[]; key: string }[] = [];
    for (let i = 0; i < 14; i++) {
      const pts: THREE.Vector3[] = [];
      const baseAngle = (i / 14) * Math.PI * 2;
      const r = 0.85 + (i % 3) * 0.08;
      for (let t = 0; t <= 12; t++) {
        const frac = t / 12;
        const y = -0.9 + frac * 1.8;
        const wobble = Math.sin(frac * Math.PI * 3 + i) * 0.06;
        pts.push(
          new THREE.Vector3(
            Math.cos(baseAngle + wobble) * r * (1 - frac * 0.15),
            y,
            Math.sin(baseAngle + wobble) * r * (1 - frac * 0.15)
          )
        );
      }
      lines.push({ points: pts, key: `fibre-${i}` });
    }
    return lines;
  }, []);

  return (
    <group>
      {fibres.map(({ points, key }) => {
        const curve = new THREE.CatmullRomCurve3(points);
        const geo = new THREE.TubeGeometry(curve, 20, 0.008, 6, false);
        return (
          <mesh key={key} geometry={geo}>
            <meshStandardMaterial color="#c06060" transparent opacity={0.35} />
          </mesh>
        );
      })}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Chamber – rounded box-ish shape for each heart chamber              */
/* ------------------------------------------------------------------ */
function Chamber({
  position,
  size,
  color,
  activeColor,
  active,
  scaleY = 1,
}: {
  position: [number, number, number];
  size: number;
  color: string;
  activeColor: string;
  active: boolean;
  scaleY?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (ref.current) {
      const mat = ref.current.material as THREE.MeshPhysicalMaterial;
      const target = active ? 0.72 : 0.3;
      mat.opacity += (target - mat.opacity) * 0.08;
      const c = new THREE.Color(active ? activeColor : color);
      mat.color.lerp(c, 0.08);
    }
  });

  return (
    <mesh ref={ref} position={position} scale={[1, scaleY, 1]}>
      <sphereGeometry args={[size, 32, 32]} />
      <meshPhysicalMaterial
        color={color}
        transparent
        opacity={0.3}
        roughness={0.4}
        clearcoat={0.3}
        clearcoatRoughness={0.6}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/*  Septum – the muscular wall dividing left/right                      */
/* ------------------------------------------------------------------ */
function Septum({ active }: { active: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(() => {
    if (ref.current) {
      const mat = ref.current.material as THREE.MeshStandardMaterial;
      const target = active ? 0.7 : 0.35;
      mat.opacity += (target - mat.opacity) * 0.08;
    }
  });

  const geo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -1.1);
    shape.quadraticCurveTo(0.06, 0, 0, 1.0);
    shape.lineTo(-0.05, 1.0);
    shape.quadraticCurveTo(-0.06, 0, -0.05, -1.1);
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, { depth: 0.9, bevelEnabled: false });
  }, []);

  return (
    <mesh ref={ref} geometry={geo} position={[0.025, 0, -0.45]}>
      <meshStandardMaterial
        color={active ? "#c92a2a" : "#e07070"}
        transparent
        opacity={0.35}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/*  Heart valves – thin disc with a slit                                */
/* ------------------------------------------------------------------ */
function Valve({
  position,
  rotation,
  color,
  open,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
  open: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (ref.current) {
      const targetAngle = open ? 0.6 : 0;
      ref.current.children.forEach((child, idx) => {
        const dir = idx === 0 ? 1 : -1;
        const mesh = child as THREE.Mesh;
        mesh.rotation.x += (dir * targetAngle - mesh.rotation.x) * 0.05;
      });
    }
  });

  return (
    <group position={position} rotation={rotation} ref={ref}>
      {/* Two leaflets */}
      {[0, 1].map((idx) => (
        <mesh key={`leaflet-${idx}`} position={[idx === 0 ? -0.06 : 0.06, 0, 0]}>
          <circleGeometry args={[0.12, 16, 0, Math.PI]} />
          <meshStandardMaterial
            color={color}
            transparent
            opacity={0.7}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Blood vessel                                                        */
/* ------------------------------------------------------------------ */
function BloodVessel({
  points,
  radius = 0.1,
  color,
  active,
}: {
  points: THREE.Vector3[];
  radius?: number;
  color: string;
  active: boolean;
}) {
  const geo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points);
    return new THREE.TubeGeometry(curve, 24, radius, 12, false);
  }, [points, radius]);

  return (
    <mesh geometry={geo}>
      <meshPhysicalMaterial
        color={color}
        transparent
        opacity={active ? 0.8 : 0.45}
        roughness={0.3}
        clearcoat={0.4}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/*  Blood particles – deterministic positions, animated in useFrame     */
/* ------------------------------------------------------------------ */
function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

function BloodParticles({ side }: { side: "left" | "right" }) {
  const count = 12;
  const meshes = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const offsets = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: (side === "left" ? 0.45 : -0.45) + (seededRandom(i + 10) - 0.5) * 0.35,
        y: -1.0 + seededRandom(i + 50) * 2.6,
        z: (seededRandom(i + 90) - 0.5) * 0.4,
        speed: 0.008 + seededRandom(i + 130) * 0.012,
      })),
    [side]
  );

  useFrame(() => {
    if (!meshes.current) return;
    for (let i = 0; i < count; i++) {
      const o = offsets[i];
      o.y += o.speed;
      if (o.y > 1.6) o.y = -1.0;
      dummy.position.set(o.x, o.y, o.z);
      dummy.scale.setScalar(0.03);
      dummy.updateMatrix();
      meshes.current.setMatrixAt(i, dummy.matrix);
    }
    meshes.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshes} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial
        color={side === "right" ? "#4080ff" : "#ee3333"}
        emissive={side === "right" ? "#2255cc" : "#cc1111"}
        emissiveIntensity={0.4}
      />
    </instancedMesh>
  );
}

/* ------------------------------------------------------------------ */
/*  Coronary arteries on the surface                                    */
/* ------------------------------------------------------------------ */
function CoronaryArteries() {
  const arteries = useMemo(() => {
    const left = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.1, 0.9, 0.65),
      new THREE.Vector3(-0.2, 0.4, 0.75),
      new THREE.Vector3(-0.5, -0.1, 0.7),
      new THREE.Vector3(-0.6, -0.6, 0.55),
      new THREE.Vector3(-0.4, -0.9, 0.35),
    ]);
    const right = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.1, 0.9, 0.65),
      new THREE.Vector3(0.25, 0.5, 0.73),
      new THREE.Vector3(0.5, 0.0, 0.68),
      new THREE.Vector3(0.45, -0.5, 0.5),
    ]);
    return [
      new THREE.TubeGeometry(left, 20, 0.022, 8, false),
      new THREE.TubeGeometry(right, 16, 0.018, 8, false),
    ];
  }, []);

  return (
    <group>
      {arteries.map((geo, i) => (
        <mesh key={`coronary-${i}`} geometry={geo}>
          <meshStandardMaterial color="#e03030" transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  HeartModel – main animated group with beating                       */
/* ------------------------------------------------------------------ */
function HeartModel({ activeStep }: { activeStep: number }) {
  const groupRef = useRef<THREE.Group>(null);

  // Realistic heartbeat: systole (quick squeeze) + diastole (slow expand)
  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    // A two-phase heartbeat cycle at ~72 bpm
    const cycle = t * 1.2; // ~72 bpm
    const phase = cycle % 1;
    let beat: number;
    if (phase < 0.15) {
      // Systole – quick contraction
      beat = 1 - 0.04 * Math.sin((phase / 0.15) * Math.PI);
    } else if (phase < 0.35) {
      // Diastole – expand back
      beat = 1 + 0.015 * Math.sin(((phase - 0.15) / 0.2) * Math.PI);
    } else {
      beat = 1;
    }
    groupRef.current.scale.set(beat, beat, beat);
  });

  // Vessel paths
  const aortaPoints = useMemo(
    () => [
      new THREE.Vector3(0.25, 0.95, 0),
      new THREE.Vector3(0.35, 1.3, 0.05),
      new THREE.Vector3(0.25, 1.65, -0.1),
      new THREE.Vector3(-0.05, 1.8, -0.15),
      new THREE.Vector3(-0.35, 1.65, -0.1),
    ],
    []
  );
  const pulmonaryPoints = useMemo(
    () => [
      new THREE.Vector3(-0.25, 0.9, 0.12),
      new THREE.Vector3(-0.4, 1.25, 0.2),
      new THREE.Vector3(-0.6, 1.3, 0.05),
    ],
    []
  );
  const vcSuperior = useMemo(
    () => [
      new THREE.Vector3(0.45, 1.6, 0.05),
      new THREE.Vector3(0.5, 1.2, 0.05),
      new THREE.Vector3(0.45, 0.8, 0),
    ],
    []
  );
  const vcInferior = useMemo(
    () => [
      new THREE.Vector3(0.45, -1.3, 0),
      new THREE.Vector3(0.42, -0.9, 0),
      new THREE.Vector3(0.4, -0.5, 0),
    ],
    []
  );
  const pulmonaryVeins = useMemo(
    () => [
      new THREE.Vector3(-0.7, 1.15, 0.15),
      new THREE.Vector3(-0.5, 0.9, 0.1),
      new THREE.Vector3(-0.35, 0.7, 0),
    ],
    []
  );

  const valveOpen = activeStep === 5;

  return (
    <group ref={groupRef}>
      {/* Outer shell */}
      <HeartShell opacity={0.18} />
      <MuscleFibres />
      <CoronaryArteries />

      {/* Septum */}
      <Septum active={activeStep === 0} />

      {/* Horizontal AV plane */}
      <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.05, 0.95, 32]} />
        <meshStandardMaterial
          color="#dd8888"
          transparent
          opacity={0.15}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* === RIGHT SIDE (viewer's left) – deoxygenated blood (blue) === */}
      {/* Right atrium */}
      <Chamber
        position={[0.45, 0.55, 0]}
        size={0.38}
        color="#93c5fd"
        activeColor="#3b82f6"
        active={activeStep === 1}
      />
      {/* Right ventricle */}
      <Chamber
        position={[0.42, -0.45, 0]}
        size={0.46}
        color="#93c5fd"
        activeColor="#2563eb"
        active={activeStep === 2}
        scaleY={1.15}
      />

      {/* === LEFT SIDE (viewer's right) – oxygenated blood (red) === */}
      {/* Left atrium */}
      <Chamber
        position={[-0.45, 0.55, 0]}
        size={0.36}
        color="#fca5a5"
        activeColor="#dc2626"
        active={activeStep === 3}
      />
      {/* Left ventricle */}
      <Chamber
        position={[-0.42, -0.5, 0]}
        size={0.52}
        color="#fca5a5"
        activeColor="#b91c1c"
        active={activeStep === 4}
        scaleY={1.2}
      />

      {/* Valves */}
      {/* Tricuspid (right AV) */}
      <Valve
        position={[0.44, 0.1, 0]}
        rotation={[0, 0, 0]}
        color="#7cacee"
        open={valveOpen}
      />
      {/* Mitral (left AV) */}
      <Valve
        position={[-0.44, 0.1, 0]}
        rotation={[0, 0, 0]}
        color="#e87070"
        open={valveOpen}
      />
      {/* Pulmonary valve */}
      <Valve
        position={[-0.28, 0.85, 0.12]}
        rotation={[0.3, 0, 0]}
        color="#7cacee"
        open={valveOpen}
      />
      {/* Aortic valve */}
      <Valve
        position={[0.2, 0.9, 0]}
        rotation={[0.2, 0, 0]}
        color="#e87070"
        open={valveOpen}
      />

      {/* === Blood vessels === */}
      {/* Aorta – red arch */}
      <BloodVessel
        points={aortaPoints}
        radius={0.11}
        color="#dc2626"
        active={activeStep === 5}
      />
      {/* Pulmonary artery – blue */}
      <BloodVessel
        points={pulmonaryPoints}
        radius={0.09}
        color="#3b82f6"
        active={activeStep === 5}
      />
      {/* Superior vena cava */}
      <BloodVessel
        points={vcSuperior}
        radius={0.08}
        color="#6090dd"
        active={activeStep === 1}
      />
      {/* Inferior vena cava */}
      <BloodVessel
        points={vcInferior}
        radius={0.08}
        color="#6090dd"
        active={activeStep === 1}
      />
      {/* Pulmonary veins */}
      <BloodVessel
        points={pulmonaryVeins}
        radius={0.06}
        color="#ee5555"
        active={activeStep === 3}
      />

      {/* Blood particles */}
      {activeStep === 5 && (
        <>
          <BloodParticles side="left" />
          <BloodParticles side="right" />
        </>
      )}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Scene + Annotations                                                 */
/* ------------------------------------------------------------------ */
function HeartScene({
  activeStep,
  onAnnotationClick,
}: {
  activeStep: number;
  onAnnotationClick: (step: number) => void;
}) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.7} />
      <directionalLight position={[-4, -2, -3]} intensity={0.25} color="#ffa0a0" />
      <pointLight position={[0, 0, 3]} intensity={0.3} color="#ffffff" />

      <HeartModel activeStep={activeStep} />

      <Annotation
        position={[0, -0.15, 1.2]}
        label="Құрылысы"
        description="4 камера, перде"
        active={activeStep === 0}
        onClick={() => onAnnotationClick(0)}
      />
      <Annotation
        position={[0.85, 0.75, 0.7]}
        label="Оң жүрекше"
        description="Венозды қан"
        active={activeStep === 1}
        onClick={() => onAnnotationClick(1)}
      />
      <Annotation
        position={[0.85, -0.55, 0.7]}
        label="Оң қарынша"
        description="Өкпеге жібереді"
        active={activeStep === 2}
        onClick={() => onAnnotationClick(2)}
      />
      <Annotation
        position={[-0.85, 0.75, 0.7]}
        label="Сол жүрекше"
        description="Артериялық қан"
        active={activeStep === 3}
        onClick={() => onAnnotationClick(3)}
      />
      <Annotation
        position={[-0.85, -0.65, 0.7]}
        label="Сол қарынша"
        description="Денеге жібереді"
        active={activeStep === 4}
        onClick={() => onAnnotationClick(4)}
      />
      <Annotation
        position={[0, 2.1, 0.4]}
        label="Қан айналым"
        description="Толық цикл"
        active={activeStep === 5}
        onClick={() => onAnnotationClick(5)}
      />

      <OrbitControls
        enableZoom
        enablePan={false}
        minDistance={3}
        maxDistance={10}
        autoRotate
        autoRotateSpeed={0.3}
      />
      <Environment preset="studio" />
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Export                                                               */
/* ------------------------------------------------------------------ */
export function Heart3D({
  activeStep,
  onAnnotationClick,
}: {
  activeStep: number;
  onAnnotationClick: (step: number) => void;
}) {
  return (
    <div className="relative h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 42 }}
        style={{ background: "transparent" }}
      >
        <HeartScene
          activeStep={activeStep}
          onAnnotationClick={onAnnotationClick}
        />
      </Canvas>
    </div>
  );
}
