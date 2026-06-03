"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { memo, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const THEME = {
  primary: new THREE.Color("#f5cc30"),
  secondary: new THREE.Color("#4a3d2b"),
  chart4: new THREE.Color("#52422e"),
  muted: new THREE.Color("#c4c4c4"),
  chart2: new THREE.Color("#4a3d2b"),
};

const GEOMETRIES: THREE.BufferGeometry[] = [
  new THREE.IcosahedronGeometry(0.42, 1),
  new THREE.TorusGeometry(0.4, 0.14, 16, 32),
  new THREE.OctahedronGeometry(0.38, 0),
  new THREE.BoxGeometry(0.46, 0.46, 0.46),
  new THREE.DodecahedronGeometry(0.36, 0),
  new THREE.TorusKnotGeometry(0.3, 0.09, 64, 8),
  new THREE.ConeGeometry(0.36, 0.65, 6),
];

const COLORS = [
  THEME.primary,
  THEME.primary.clone().multiplyScalar(0.6),
  THEME.secondary,
  THEME.chart4,
  THEME.primary.clone().multiplyScalar(0.45),
  THEME.muted,
  THEME.chart2,
];

const COUNT = GEOMETRIES.length;
const PARTICLE_COUNT = 300;

function edgePosition(range: number): number {
  const dir = Math.random() > 0.5 ? 1 : -1;
  return dir * range * (0.8 + Math.random() * 0.2);
}

function createGlowTexture(): THREE.Texture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();
  const half = size / 2;
  const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.12, "rgba(255,255,255,0.85)");
  gradient.addColorStop(0.35, "rgba(255,255,255,0.25)");
  gradient.addColorStop(0.65, "rgba(255,255,255,0.04)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

interface ShapeConfig {
  id: number;
  geometry: THREE.BufferGeometry;
  color: THREE.Color;
  position: [number, number, number];
  amplitude: number;
  frequency: number;
  phase: number;
  spinX: number;
  spinY: number;
}

function createShapeConfigs(): ShapeConfig[] {
  return Array.from({ length: COUNT }, (_, i) => ({
    id: i,
    geometry: GEOMETRIES[i],
    color: COLORS[i],
    position: [
      edgePosition(3.2),
      edgePosition(2.5),
      (Math.random() - 0.5) * 3.2,
    ] as [number, number, number],
    amplitude: 0.15 + Math.random() * 0.35,
    frequency: 0.25 + Math.random() * 0.45,
    phase: Math.random() * Math.PI * 2,
    spinX: 0.25 + Math.random() * 0.6,
    spinY: 0.2 + Math.random() * 0.7,
  }));
}

const FloatingShape = memo(function FloatingShape({
  config,
}: {
  config: ShapeConfig;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const initPos = config.position;

  useFrame((state) => {
    const g = groupRef.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const y =
      initPos[1] +
      Math.sin(t * config.frequency + config.phase) * config.amplitude;
    const x =
      initPos[0] +
      Math.cos(t * config.frequency * 0.7 + config.phase) *
        config.amplitude *
        0.5;
    g.position.set(x, y, initPos[2]);
    g.rotation.x += config.spinX * 0.004;
    g.rotation.y += config.spinY * 0.004;

    if (glowRef.current) {
      const pulse = 1 + Math.sin(t * 2.2 + config.phase) * 0.05;
      glowRef.current.scale.setScalar(1.2 * pulse);
    }
  });

  return (
    <group ref={groupRef} position={initPos}>
      <mesh ref={glowRef} geometry={config.geometry} scale={1.2}>
        <meshBasicMaterial
          color={config.color}
          transparent
          opacity={0.04}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh geometry={config.geometry}>
        <meshBasicMaterial
          color={config.color}
          wireframe
          transparent
          opacity={0.5}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
});

function Particles({ texture }: { texture: THREE.Texture }) {
  const pointsRef = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 7;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.015;
    pointsRef.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.08) * 0.04;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={PARTICLE_COUNT}
        />
      </bufferGeometry>
      <pointsMaterial
        map={texture}
        color={THEME.primary}
        size={0.12}
        sizeAttenuation
        transparent
        opacity={0.3}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function SceneContent() {
  const groupRef = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const shapeConfigs = useMemo(() => createShapeConfigs(), []);
  const glowTexture = useMemo(() => createGlowTexture(), []);

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      target.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handle, { passive: true });
    return () => window.removeEventListener("mousemove", handle);
  }, []);

  useFrame((_, delta) => {
    const g = groupRef.current;
    if (!g) return;
    mouse.current.x += (target.current.x - mouse.current.x) * delta * 3;
    mouse.current.y += (target.current.y - mouse.current.y) * delta * 3;
    g.rotation.y = mouse.current.x * 0.12;
    g.rotation.x = mouse.current.y * 0.08;
  });

  return (
    <group ref={groupRef}>
      {shapeConfigs.map((cfg) => (
        <FloatingShape key={cfg.id} config={cfg} />
      ))}
      <Particles texture={glowTexture} />
    </group>
  );
}

export function Scene() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas
        style={{ background: "transparent" }}
        camera={{ position: [0, 0, 7.5], fov: 55 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        dpr={[1, 2]}
      >
        <SceneContent />
      </Canvas>
    </div>
  );
}
