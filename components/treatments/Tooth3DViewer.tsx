// components/treatments/Tooth3DViewer.tsx
"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Float,
  useGLTF,
  Center,
  ContactShadows,
} from "@react-three/drei";
import * as THREE from "three";

export type DentalConditionType =
  | "cavity"
  | "pulpitis"
  | "plaque"
  | "gingivitis"
  | "whitening"
  | "alignment";

interface Tooth3DViewerProps {
  condition: DentalConditionType;
  isHealed: boolean;
}

function createSparkleGeometry(): THREE.ShapeGeometry {
  const s = new THREE.Shape();
  const outer = 0.18;
  const inner = 0.04;
  s.moveTo(0, outer);
  s.quadraticCurveTo(inner, inner, outer, 0);
  s.quadraticCurveTo(inner, -inner, 0, -outer);
  s.quadraticCurveTo(-inner, -inner, -outer, 0);
  s.quadraticCurveTo(-inner, inner, 0, outer);
  return new THREE.ShapeGeometry(s, 16);
}

/**
 * Realistic multi-layered dark cavity cluster tucked into the top occlusal groove
 */
function RealisticCavity({
  position = [0.0, 0.96, 0.08],
}: {
  position?: [number, number, number];
}) {
  return (
    <group position={position} rotation={[0.15, 0.1, -0.05]}>
      {/* Outer light-brown enamel stain hugging the top fissure */}
      <mesh scale={[1.6, 0.45, 1.35]} position={[0, -0.01, 0]}>
        <sphereGeometry args={[0.24, 24, 24]} />
        <meshStandardMaterial
          color="#6b4f35"
          roughness={0.92}
          transparent
          opacity={0.85}
          polygonOffset
          polygonOffsetFactor={-1}
        />
      </mesh>

      {/* Mid dark-brown decayed dentin rim */}
      <mesh scale={[1.25, 0.5, 1.0]} position={[0.01, 0.01, 0.02]}>
        <dodecahedronGeometry args={[0.19, 1]} />
        <meshStandardMaterial
          color="#3b2618"
          roughness={0.96}
          polygonOffset
          polygonOffsetFactor={-2}
        />
      </mesh>

      {/* Deep black hollow cavity pit (center) */}
      <mesh scale={[1.1, 0.52, 0.9]} position={[0.01, 0.03, 0.04]}>
        <dodecahedronGeometry args={[0.14, 1]} />
        <meshStandardMaterial
          color="#0a0604"
          roughness={1.0}
          metalness={0}
          polygonOffset
          polygonOffsetFactor={-3}
        />
      </mesh>
    </group>
  );
}

function GLBToothModel({
  condition,
  isHealed,
}: {
  condition: DentalConditionType;
  isHealed: boolean;
}) {
  const { scene } = useGLTF("/models/tooth.glb");
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const sparklesRef = useRef<THREE.Group>(null);

  const sparkleGeometry = useMemo(() => createSparkleGeometry(), []);

  // Auto-normalize any downloaded GLB scale & apply Before/After enamel tint
  const { clonedScene, autoScale } = useMemo(() => {
    const clone = scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const normalizedScale = 2.3 / maxDim;

    clone.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (mesh.material) {
          const mat = (mesh.material as THREE.MeshStandardMaterial).clone();
          if (!isHealed && condition === "whitening") {
            mat.color.lerp(new THREE.Color("#facc15"), 0.42);
          } else if (!isHealed && condition === "plaque") {
            mat.color.lerp(new THREE.Color("#fef08a"), 0.3);
          } else if (isHealed) {
            mat.color.lerp(new THREE.Color("#ffffff"), 0.25);
            mat.roughness = Math.min(mat.roughness ?? 0.3, 0.2);
          }
          mesh.material = mat;
        }
      }
    });

    return { clonedScene: clone, autoScale: normalizedScale };
  }, [scene, condition, isHealed]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      if (isHealed) {
        groupRef.current.rotation.y += delta * 0.4;
        groupRef.current.rotation.z = THREE.MathUtils.lerp(
          groupRef.current.rotation.z,
          0,
          0.1
        );
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          0,
          0.1
        );
      } else {
        // Keep the tooth straight upright (only tilt on the Alignment condition)
        groupRef.current.rotation.y = -Math.PI / 2 + Math.sin(t * 0.6) * 0.14;
        groupRef.current.rotation.z = THREE.MathUtils.lerp(
          groupRef.current.rotation.z,
          condition === "alignment" ? -0.22 : 0,
          0.1
        );
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          0,
          0.1
        );
      }
    }

    if (pulseRef.current && !isHealed) {
      pulseRef.current.scale.setScalar(1 + Math.sin(t * 5) * 0.18);
    }

    if (sparklesRef.current && isHealed) {
      sparklesRef.current.children.forEach((child, idx) => {
        const pulse = 0.75 + Math.sin(t * 3.5 + idx * 1.6) * 0.3;
        child.scale.setScalar(pulse);
      });
    }
  });

  return (
    <Float speed={isHealed ? 2.1 : 0.9} floatIntensity={isHealed ? 0.22 : 0.06}>
      <group ref={groupRef}>
        <Center>
          <primitive object={clonedScene} scale={autoScale} />
        </Center>

        {/* === UNTREATED (BEFORE) OVERLAYS === */}

        {/* 1. Cavities & Decay (tucked into top chewing groove) */}
        {!isHealed && condition === "cavity" && (
          <RealisticCavity position={[0.0, 0.96, 0.08]} />
        )}

        {/* 2. Deep Toothache (RCT) */}
        {!isHealed && condition === "pulpitis" && (
          <mesh ref={pulseRef} position={[0.24, -0.45, 0.32]}>
            <sphereGeometry args={[0.24, 20, 20]} />
            <meshBasicMaterial color="#ef4444" transparent opacity={0.48} />
          </mesh>
        )}

        {/* 3. Plaque & Tartar */}
        {!isHealed && condition === "plaque" && (
          <group position={[0, -0.18, 0.48]}>
            {[-0.32, -0.1, 0.12, 0.32].map((xPos, i) => (
              <mesh
                key={i}
                position={[xPos, (i % 2) * 0.04, 0]}
                scale={[1.25, 0.6, 0.55]}
              >
                <sphereGeometry args={[0.11, 16, 16]} />
                <meshStandardMaterial color="#ca8a04" roughness={0.85} />
              </mesh>
            ))}
          </group>
        )}

        {/* 4. Bleeding Gums */}
        {!isHealed && condition === "gingivitis" && (
          <mesh position={[0, -0.15, 0]} scale={[1.0, 0.35, 0.88]}>
            <torusGeometry args={[0.72, 0.11, 16, 40]} />
            <meshStandardMaterial color="#e11d48" roughness={0.35} />
          </mesh>
        )}

        {/* === AFTER TREATMENT: FLOATING SPARKLES === */}
        {isHealed && (
          <group ref={sparklesRef}>
            <mesh
              geometry={sparkleGeometry}
              position={[0.98, 0.8, 0.35]}
              scale={1.1}
            >
              <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
            </mesh>
            <mesh
              geometry={sparkleGeometry}
              position={[-0.98, 0.62, 0.32]}
              scale={0.85}
            >
              <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
            </mesh>
            <mesh
              geometry={sparkleGeometry}
              position={[0.88, -0.58, 0.32]}
              scale={0.95}
            >
              <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
            </mesh>
          </group>
        )}
      </group>
    </Float>
  );
}

useGLTF.preload("/models/tooth.glb");

export default function Tooth3DViewer({
  condition,
  isHealed,
}: Tooth3DViewerProps) {
  return (
    <div className="w-full h-[320px] sm:h-[360px] cursor-grab active:cursor-grabbing relative">
      <Canvas
        shadows
        camera={{ position: [0, 0.95, 4.1], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.05} />
        <hemisphereLight args={["#ffffff", "#bae6fd", 0.8]} />
        <directionalLight position={[4, 6, 6]} intensity={1.4} castShadow />
        <directionalLight
          position={[-4, 3, 4]}
          intensity={0.7}
          color="#e0f2fe"
        />

        <Suspense fallback={null}>
          <GLBToothModel condition={condition} isHealed={isHealed} />
        </Suspense>

        <ContactShadows
          position={[0, -1.25, 0]}
          opacity={0.4}
          scale={5}
          blur={2.4}
          far={4}
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={(Math.PI * 3) / 4}
        />
      </Canvas>

      <div className="pointer-events-none absolute bottom-2 right-3 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-900/75 text-teal-200 border border-teal-500/30">
        {isHealed ? "✨ Happy Restored Tooth" : "Drag to Rotate 360°"}
      </div>
    </div>
  );
}