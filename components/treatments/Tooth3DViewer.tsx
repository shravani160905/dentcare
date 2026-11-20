// components/treatments/Tooth3DViewer.tsx
"use client";

import { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows, Sparkles } from "@react-three/drei";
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

function Glossy3DMolar({ condition, isHealed }: Tooth3DViewerProps) {
  // 1. Sculpted 3D Molar Crown (Rounded cusps, vertical developmental grooves, tapered neck)
  const crownGeometry = useMemo(() => {
    const geo = new THREE.SphereGeometry(1.12, 72, 72);
    const pos = geo.attributes.position;

    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);

      // Normalize height (-1.12 to +1.12 -> -1 to +1)
      const ny = y / 1.12;
      const angle = Math.atan2(z, x);

      // Four rounded molar lobes + subtle vertical developmental grooves
      const lobeFactor =
        1 +
        0.085 * Math.cos(angle * 4 + Math.PI / 4) -
        0.045 * Math.pow(Math.cos(angle * 2), 4);

      if (ny >= 0) {
        // Upper crown: gentle occlusal dimple in the very center + 4 rounded cusps
        const radial = Math.sqrt(x * x + z * z) / 1.12;
        const cuspLift = Math.sin(radial * Math.PI) * 0.16;
        const centerDimple = Math.exp(-radial * radial * 5.5) * -0.18;

        x *= lobeFactor * (1.02 - ny * 0.08);
        z *= lobeFactor * (0.98 - ny * 0.08);
        y = y * 0.72 + cuspLift + centerDimple;
      } else {
        // Lower crown tapering smoothly into the neck/furcation
        const neckTaper = 1 + ny * 0.24; // narrows toward y = -1
        x *= lobeFactor * neckTaper * 1.02;
        z *= lobeFactor * neckTaper * 0.98;
        y *= 0.68;
      }

      pos.setXYZ(i, x, y, z);
    }

    geo.computeVertexNormals();
    return geo;
  }, []);

  // 2. Smooth, Organic Tapered Molar Root Geometry
  const rootGeometry = useMemo(() => {
    const geo = new THREE.CylinderGeometry(0.36, 0.045, 1.65, 36, 28);
    const pos = geo.attributes.position;

    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      const y = pos.getY(i);
      let z = pos.getZ(i);

      // Normalized t from top (0) to root tip (1)
      const t = (0.825 - y) / 1.65;

      // Smooth organic bullet-tip taper
      const smoothScale = Math.cos(t * Math.PI * 0.46);
      x *= Math.max(0.12, smoothScale);
      z *= Math.max(0.12, smoothScale);

      // Subtle natural root curvature toward tip
      x += Math.pow(t, 2.2) * 0.14;

      pos.setXYZ(i, x, y, z);
    }

    geo.computeVertexNormals();
    return geo;
  }, []);

  // Visual states for Before vs After
  const isYellowed = !isHealed && (condition === "whitening" || condition === "plaque");
  const isCrooked = !isHealed && condition === "alignment";
  const isGumSwollen = !isHealed && condition === "gingivitis";

  // Ivory-pearl enamel matching your reference image (bright pure white when healed)
  const enamelColor = isHealed
    ? "#ffffff"
    : isYellowed
    ? "#eab308"
    : "#f7f5f0";

  const rootColor = isHealed ? "#f8fafc" : "#efeCE4";

  return (
    <group
      position={[0, 0.28, 0]}
      rotation={[0.08, -0.35, isCrooked ? -0.22 : 0]}
    >
      {/* Main Glossy Sculpted Crown */}
      <mesh geometry={crownGeometry} position={[0, 0.46, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={enamelColor}
          roughness={isHealed ? 0.08 : 0.14}
          metalness={0.01}
          clearcoat={1.0}
          clearcoatRoughness={0.07}
          reflectivity={0.9}
          sheen={0.35}
          sheenColor="#fffbeb"
        />
      </mesh>

      {/* Four Smooth Tapered Roots (Front-Left, Front-Right, Back-Left, Back-Right) */}
      <mesh
        geometry={rootGeometry}
        position={[-0.44, -0.62, 0.34]}
        rotation={[0.06, 0.2, 0.09]}
        castShadow
      >
        <meshPhysicalMaterial
          color={rootColor}
          roughness={0.18}
          clearcoat={0.85}
          clearcoatRoughness={0.12}
        />
      </mesh>

      <mesh
        geometry={rootGeometry}
        position={[0.44, -0.62, 0.34]}
        rotation={[0.06, -0.2, -0.09]}
        castShadow
      >
        <meshPhysicalMaterial
          color={rootColor}
          roughness={0.18}
          clearcoat={0.85}
          clearcoatRoughness={0.12}
        />
      </mesh>

      <mesh
        geometry={rootGeometry}
        position={[-0.42, -0.6, -0.34]}
        rotation={[-0.08, -0.2, 0.08]}
        castShadow
      >
        <meshPhysicalMaterial
          color={rootColor}
          roughness={0.18}
          clearcoat={0.85}
          clearcoatRoughness={0.12}
        />
      </mesh>

      <mesh
        geometry={rootGeometry}
        position={[0.42, -0.6, -0.34]}
        rotation={[-0.08, 0.2, -0.08]}
        castShadow
      >
        <meshPhysicalMaterial
          color={rootColor}
          roughness={0.18}
          clearcoat={0.85}
          clearcoatRoughness={0.12}
        />
      </mesh>

      {/* PROBLEM 1: Dark Cavity Pit on the Occlusal Crown */}
      {!isHealed && condition === "cavity" && (
        <group position={[0.12, 1.05, 0.38]}>
          <mesh>
            <sphereGeometry args={[0.24, 24, 24]} />
            <meshStandardMaterial color="#1c1917" roughness={0.9} />
          </mesh>
          <mesh position={[0.06, -0.04, 0.06]}>
            <sphereGeometry args={[0.16, 20, 20]} />
            <meshStandardMaterial color="#451a03" roughness={0.85} />
          </mesh>
        </group>
      )}

      {/* PROBLEM 2: Deep Infection & Throbbing Nerve Pain (Pulpitis) */}
      {!isHealed && condition === "pulpitis" && (
        <group>
          {/* Deep dark decay spot */}
          <mesh position={[0.15, 1.02, 0.42]}>
            <sphereGeometry args={[0.25, 24, 24]} />
            <meshStandardMaterial color="#1c1917" roughness={0.9} />
          </mesh>
          {/* Glowing red nerve pain inside the root */}
          <mesh position={[0.25, -0.15, 0.48]}>
            <sphereGeometry args={[0.32, 24, 24]} />
            <meshStandardMaterial
              color="#dc2626"
              emissive="#ef4444"
              emissiveIntensity={0.85}
              transparent
              opacity={0.78}
            />
          </mesh>
        </group>
      )}

      {/* PROBLEM 3: Hardened Yellow Tartar / Plaque Collar */}
      {!isHealed && condition === "plaque" && (
        <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.88, 0.14, 20, 48]} />
          <meshStandardMaterial color="#ca8a04" roughness={0.75} />
        </mesh>
      )}

      {/* PROBLEM 4: Swollen, Inflamed Red Gum Line (Gingivitis) */}
      {!isHealed && condition === "gingivitis" && (
        <mesh position={[0, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.92, isGumSwollen ? 0.2 : 0.12, 24, 48]} />
          <meshPhysicalMaterial
            color="#be123c"
            roughness={0.25}
            clearcoat={0.85}
            transparent
            opacity={0.9}
          />
        </mesh>
      )}

      {/* AFTER TREATMENT: Sparkling Healthy Smile Glow */}
      {isHealed && (
        <Sparkles
          count={30}
          scale={3.2}
          size={4}
          speed={0.4}
          color="#5eead4"
        />
      )}
    </group>
  );
}

export default function Tooth3DViewer({
  condition,
  isHealed,
}: Tooth3DViewerProps) {
  return (
    <div className="w-full h-[320px] sm:h-[360px] cursor-grab active:cursor-grabbing">
      <Canvas
        shadows
        camera={{ position: [0, 0.15, 4.8], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[5, 8, 6]} intensity={1.4} castShadow />
        <directionalLight position={[-4, 3, -4]} intensity={0.5} color="#e0f2fe" />
        <pointLight position={[0, -2, 3]} intensity={0.35} color="#2dd4bf" />

        {/* Studio HDRI reflections for that glossy ceramic-pearl tooth shine */}
        <Environment preset="studio" />

        <Glossy3DMolar condition={condition} isHealed={isHealed} />

        <ContactShadows
          position={[0, -1.55, 0]}
          opacity={0.42}
          scale={5.5}
          blur={2.4}
          far={4}
          color="#042f2e"
        />

        {/* Stays still until the viewer drags or zooms */}
        <OrbitControls
          autoRotate={false}
          enablePan={false}
          minDistance={3.5}
          maxDistance={6.5}
          enableDamping
          dampingFactor={0.07}
        />
      </Canvas>
    </div>
  );
}