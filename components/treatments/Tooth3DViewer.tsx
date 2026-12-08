// components/treatments/Tooth3DViewer.tsx
"use client";

import { useRef, useMemo, Suspense, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, useGLTF, Center } from "@react-three/drei";
import * as THREE from "three";

export type ConditionId =
  | "cavity"
  | "rct"
  | "plaque"
  | "gum"
  | "whitening"
  | "alignment";

interface Tooth3DViewerProps {
  condition: ConditionId;
  isAfter?: boolean;
  showAfter?: boolean;
}

/**
 * 4-point star sparkle geometry for the "After Treatment" happy tooth
 */
function createSparkleGeometry(): THREE.ShapeGeometry {
  const s = new THREE.Shape();
  const outer = 0.2;
  const inner = 0.045;
  s.moveTo(0, outer);
  s.quadraticCurveTo(inner, inner, outer, 0);
  s.quadraticCurveTo(inner, -inner, 0, -outer);
  s.quadraticCurveTo(-inner, -inner, -outer, 0);
  s.quadraticCurveTo(-inner, inner, 0, outer);
  return new THREE.ShapeGeometry(s, 16);
}

/**
 * Renders your downloaded Sketchfab 3D tooth (/public/models/tooth.glb)
 * with Before (Untreated Problem) & After (Restored & Sparkling) states.
 */
function GLBToothModel({
  condition,
  treated,
}: {
  condition: ConditionId;
  treated: boolean;
}) {
  const { scene } = useGLTF("/models/tooth.glb");
  const groupRef = useRef<THREE.Group>(null);
  const painRef = useRef<THREE.Mesh>(null);
  const sparklesRef = useRef<THREE.Group>(null);

  const sparkleGeometry = useMemo(() => createSparkleGeometry(), []);

  // Auto-normalize any Sketchfab model scale so it always fits the frame cleanly
  const { clonedScene, autoScale } = useMemo(() => {
    const clone = scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const normalizedScale = 2.35 / maxDim;

    clone.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (mesh.material) {
          const mat = (mesh.material as THREE.MeshStandardMaterial).clone();
          // Apply subtle clinical enamel tint only when untreated for whitening/plaque
          if (!treated && condition === "whitening") {
            mat.color.lerp(new THREE.Color("#facc15"), 0.45);
          } else if (!treated && condition === "plaque") {
            mat.color.lerp(new THREE.Color("#fef08a"), 0.35);
          } else if (treated) {
            mat.roughness = Math.min(mat.roughness ?? 0.3, 0.22);
          }
          mesh.material = mat;
        }
      }
    });

    return { clonedScene: clone, autoScale: normalizedScale };
  }, [scene, condition, treated]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      if (treated) {
        // Happy gentle showcase spin after treatment
        groupRef.current.rotation.y += delta * 0.45;
        groupRef.current.rotation.z = THREE.MathUtils.lerp(
          groupRef.current.rotation.z,
          0,
          0.12
        );
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          0,
          0.12
        );
      } else {
        // Worried slump & shiver before treatment
        groupRef.current.rotation.y = Math.sin(t * 0.9) * 0.22;
        groupRef.current.rotation.z =
          (condition === "alignment" ? -0.18 : -0.05) + Math.sin(t * 4.5) * 0.025;
        groupRef.current.rotation.x = 0.08;
      }
    }

    if (painRef.current && !treated) {
      painRef.current.scale.setScalar(1 + Math.sin(t * 5) * 0.2);
    }

    if (sparklesRef.current && treated) {
      sparklesRef.current.children.forEach((child, idx) => {
        const pulse = 0.75 + Math.sin(t * 3.4 + idx * 1.6) * 0.32;
        child.scale.setScalar(pulse);
      });
    }
  });

  return (
    <Float speed={treated ? 2.2 : 1.1} floatIntensity={treated ? 0.28 : 0.08}>
      <group ref={groupRef}>
        <Center>
          <primitive object={clonedScene} scale={autoScale} />
        </Center>

        {/* === UNTREATED PROBLEM OVERLAYS === */}
        {/* 1. Cavities & Decay */}
        {!treated && condition === "cavity" && (
          <group position={[0.42, 0.62, 0.48]}>
            <mesh>
              <sphereGeometry args={[0.16, 20, 20]} />
              <meshStandardMaterial color="#291d18" roughness={0.9} />
            </mesh>
            <mesh ref={painRef}>
              <sphereGeometry args={[0.25, 20, 20]} />
              <meshBasicMaterial color="#ef4444" transparent opacity={0.38} />
            </mesh>
          </group>
        )}

        {/* 2. Deep Toothache (RCT) */}
        {!treated && condition === "rct" && (
          <mesh ref={painRef} position={[0.35, -0.52, 0.38]}>
            <sphereGeometry args={[0.25, 20, 20]} />
            <meshBasicMaterial color="#ef4444" transparent opacity={0.5} />
          </mesh>
        )}

        {/* 3. Plaque & Tartar */}
        {!treated && condition === "plaque" && (
          <group position={[0, -0.25, 0.52]}>
            {[-0.36, -0.12, 0.14, 0.36].map((xPos, i) => (
              <mesh key={i} position={[xPos, (i % 2) * 0.04, 0]} scale={[1.3, 0.65, 0.6]}>
                <sphereGeometry args={[0.12, 16, 16]} />
                <meshStandardMaterial color="#ca8a04" roughness={0.85} />
              </mesh>
            ))}
          </group>
        )}

        {/* 4. Bleeding Gums */}
        {!treated && condition === "gum" && (
          <mesh position={[0, -0.22, 0]} scale={[1.05, 0.38, 0.9]}>
            <torusGeometry args={[0.78, 0.12, 16, 40]} />
            <meshStandardMaterial color="#e11d48" roughness={0.35} />
          </mesh>
        )}

        {/* === AFTER TREATMENT: FLOATING SPARKLES === */}
        {treated && (
          <group ref={sparklesRef}>
            <mesh geometry={sparkleGeometry} position={[1.05, 0.85, 0.35]} scale={1.15}>
              <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
            </mesh>
            <mesh geometry={sparkleGeometry} position={[-1.08, 0.65, 0.35]} scale={0.9}>
              <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
            </mesh>
            <mesh geometry={sparkleGeometry} position={[-0.95, -0.68, 0.35]} scale={1.0}>
              <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
            </mesh>
          </group>
        )}
      </group>
    </Float>
  );
}

/**
 * Fallback placeholder if /public/models/tooth.glb hasn't been placed yet
 */
function MissingModelNotice() {
  return (
    <mesh>
      <boxGeometry args={[1.2, 1.2, 1.2]} />
      <meshStandardMaterial color="#14b8a6" wireframe />
    </mesh>
  );
}

export default function Tooth3DViewer({
  condition,
  isAfter,
  showAfter,
}: Tooth3DViewerProps) {
  const treated = Boolean(isAfter ?? showAfter);
  const [hasGLB, setHasGLB] = useState(false);

  useEffect(() => {
    fetch("/models/tooth.glb", { method: "HEAD" })
      .then((res) => setHasGLB(res.ok))
      .catch(() => setHasGLB(false));
  }, []);

  return (
    <div className="w-full h-[320px] sm:h-[360px] cursor-grab active:cursor-grabbing relative">
      <Canvas
        shadows
        camera={{ position: [0, 0.05, 4.2], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.05} />
        <hemisphereLight args={["#ffffff", "#bae6fd", 0.8]} />
        <directionalLight position={[4, 6, 6]} intensity={1.4} castShadow />
        <directionalLight position={[-4, 3, 4]} intensity={0.7} color="#e0f2fe" />

        <Suspense fallback={<MissingModelNotice />}>
          {hasGLB ? (
            <GLBToothModel condition={condition} treated={treated} />
          ) : (
            <MissingModelNotice />
          )}
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={(Math.PI * 3) / 4}
        />
      </Canvas>

      <div className="pointer-events-none absolute bottom-2 right-3 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-900/75 text-teal-200 border border-teal-500/30">
        {!hasGLB
          ? "Place tooth.glb in public/models/"
          : treated
          ? "✨ Happy Restored Tooth"
          : "😟 Untreated Condition"}
      </div>
    </div>
  );
}