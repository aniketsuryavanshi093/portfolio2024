"use client";

import React, { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei/core/Float";
import { MeshDistortMaterial } from "@react-three/drei/core/MeshDistortMaterial";
import { Sparkles } from "@react-three/drei/core/Sparkles";
import { Stars } from "@react-three/drei/core/Stars";
import { useTexture } from "@react-three/drei/core/useTexture";
import * as THREE from "three";

/** Tech icons that already ship with the site (public/images/icons). */
const ICONS = [
  "/images/icons/react.png",
  "/images/icons/ts.png",
  "/images/icons/js.png",
  "/images/icons/mongo.png",
  "/images/icons/backend.png",
  "/images/icons/web.png",
  "/images/icons/mobile.png",
  "/images/icons/next.png",
];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function scrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? clamp(window.scrollY / max) : 0;
}

function Core() {
  const mesh = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.Mesh>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (mesh.current) {
      mesh.current.rotation.y += dt * 0.25;
      mesh.current.rotation.x = Math.sin(t * 0.3) * 0.2;
    }
    if (wire.current) {
      wire.current.rotation.y -= dt * 0.18;
      wire.current.rotation.z += dt * 0.1;
    }
    if (ring1.current) ring1.current.rotation.z += dt * 0.35;
    if (ring2.current) ring2.current.rotation.x += dt * 0.28;
  });

  return (
    <group>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.25, 12]} />
        <MeshDistortMaterial
          color="#6d5cf0"
          emissive="#1d4ed8"
          emissiveIntensity={0.55}
          roughness={0.15}
          metalness={0.85}
          distort={0.38}
          speed={1.8}
        />
      </mesh>
      <mesh ref={wire} scale={1.55}>
        <icosahedronGeometry args={[1.25, 1]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.35} />
      </mesh>
      <mesh ref={ring1} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.35, 0.012, 8, 160]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.65} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 3, 0.6, 0]}>
        <torusGeometry args={[2.9, 0.01, 8, 160]} />
        <meshBasicMaterial color="#f472b6" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

function IconChips({ radius }: { radius: number }) {
  const textures = useTexture(ICONS);
  const group = useRef<THREE.Group>(null);

  useMemo(() => {
    textures.forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
    });
  }, [textures]);

  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.22;
  });

  return (
    <group ref={group}>
      {textures.map((tex, i) => {
        const a = (i / textures.length) * Math.PI * 2;
        const y = Math.sin(i * 1.7) * 1.1;
        const isDark = i === textures.length - 1; // next.png is black on transparent
        return (
          <Float key={i} speed={1.6 + (i % 3) * 0.4} rotationIntensity={0.6} floatIntensity={1.2}>
            <group position={[Math.cos(a) * radius, y, Math.sin(a) * radius]}>
              <mesh>
                <circleGeometry args={[0.52, 40]} />
                <meshBasicMaterial color={isDark ? "#f1f5f9" : "#0e1020"} transparent opacity={0.88} side={THREE.DoubleSide} />
              </mesh>
              <mesh position={[0, 0, 0.01]}>
                <ringGeometry args={[0.5, 0.55, 48]} />
                <meshBasicMaterial color={i % 2 ? "#8b5cf6" : "#22d3ee"} side={THREE.DoubleSide} />
              </mesh>
              <mesh position={[0, 0, 0.02]}>
                <planeGeometry args={[0.66, 0.66]} />
                <meshBasicMaterial map={tex} transparent side={THREE.DoubleSide} toneMapped={false} />
              </mesh>
            </group>
          </Float>
        );
      })}
    </group>
  );
}

function Rig({ children }: { children: React.ReactNode }) {
  const rig = useRef<THREE.Group>(null);
  const size = useThree((s) => s.size);
  const target = useRef({ x: 0, y: 0, z: 0, ry: 0, s: 1 });

  useFrame((state, dt) => {
    const g = rig.current;
    if (!g) return;
    const p = scrollProgress();
    const desktop = size.width > 900;

    // Scroll choreography: the object glides side to side and tumbles as the
    // page builds. On small screens it stays centred and fades back.
    target.current.x = desktop ? Math.sin(p * Math.PI * 3.2 + 0.4) * 2.6 : 0;
    target.current.y = desktop ? Math.cos(p * Math.PI * 2) * 0.35 : 1.1 - p * 0.6;
    target.current.z = desktop ? -p * 1.2 : -2.2;
    target.current.ry = p * Math.PI * 4;
    target.current.s = desktop ? 1 - Math.sin(p * Math.PI) * 0.18 : 0.62;

    const k = 1 - Math.exp(-dt * 3.2);
    g.position.x += (target.current.x - g.position.x) * k;
    g.position.y += (target.current.y - g.position.y) * k;
    g.position.z += (target.current.z - g.position.z) * k;
    g.rotation.y += (target.current.ry - g.rotation.y) * k;
    const s = g.scale.x + (target.current.s - g.scale.x) * k;
    g.scale.setScalar(s);

    // Gentle mouse parallax on the camera
    state.camera.position.x += (state.pointer.x * 0.6 - state.camera.position.x) * 0.04;
    state.camera.position.y += (state.pointer.y * 0.4 - state.camera.position.y) * 0.04;
    state.camera.lookAt(0, 0, 0);
  });

  return <group ref={rig}>{children}</group>;
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[6, 5, 6]} intensity={60} color="#22d3ee" />
      <pointLight position={[-6, -3, 4]} intensity={50} color="#f472b6" />
      <pointLight position={[0, 4, -5]} intensity={30} color="#8b5cf6" />
    </>
  );
}

export default function Scene3D() {
  const mobile = typeof window !== "undefined" && window.innerWidth < 700;

  return (
    <Canvas
      dpr={[1, mobile ? 1.25 : 1.75]}
      camera={{ position: [0, 0, 8.2], fov: 45 }}
      gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
      eventSource={undefined}
      style={{ pointerEvents: "none" }}
    >
      <Lights />
      <Stars radius={60} depth={50} count={mobile ? 900 : 2200} factor={3.2} saturation={0.6} fade speed={1.2} />
      <Sparkles count={mobile ? 30 : 70} scale={[14, 9, 8]} size={3} speed={0.45} color="#a5b4fc" />
      <Suspense fallback={null}>
        <Rig>
          <Core />
          <IconChips radius={mobile ? 2.9 : 3.4} />
        </Rig>
      </Suspense>
    </Canvas>
  );
}
