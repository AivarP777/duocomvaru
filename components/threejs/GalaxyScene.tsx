'use client'
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useMemo, useRef } from "react";

// Loo ümmargune sprite tekstuur
function createCircleTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

function RotatingGalaxy() {
  const points = useRef<THREE.Points>(null!);
  const timeRef = useRef(0);

  const { positions, basePositions, colors, texture } = useMemo(() => {
    const particles = 15000;
    const positions = new Float32Array(particles * 3);
    const basePositions = new Float32Array(particles * 3);
    const colors = new Float32Array(particles * 3);

    const colorInside = new THREE.Color("#ff8c00");
    const colorOutside = new THREE.Color("#a020f0");

    for (let i = 0; i < particles; i++) {
      const radius = Math.random() * 20;
      const spinAngle = radius * 1.5;
      const branchAngle = ((i % 5) / 5) * Math.PI * 2;

      const spread = 0.2 + radius * 0.05;

      const randomX = (Math.random() - 0.5) * spread;
      const randomY = (Math.random() - 0.5) * spread;
      const randomZ = (Math.random() - 0.5) * spread;

      const x = Math.cos(branchAngle + spinAngle) * radius + randomX;
      const y = randomY * 0.5;
      const z = Math.sin(branchAngle + spinAngle) * radius + randomZ;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = y;
      basePositions[i * 3 + 2] = z;

      const t = radius / 15;
      const mixedColor = colorInside.clone().lerp(colorOutside, t);
      if (radius < 5) mixedColor.multiplyScalar(2.0);

      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }

    return { positions, basePositions, colors, texture: createCircleTexture() };
  }, []);

  useFrame((_, delta) => {
    timeRef.current += delta;

    if (points.current) {
      const pos = points.current.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        const i3 = i * 3;
        const baseX = basePositions[i3];
        const baseY = basePositions[i3 + 1];
        const baseZ = basePositions[i3 + 2];

        // Väike ujuv liikumine
        pos.array[i3] = baseX + Math.sin(timeRef.current + i) * 0.05;
        pos.array[i3 + 1] = baseY + Math.cos(timeRef.current * 0.7 + i) * 0.05;
        pos.array[i3 + 2] = baseZ + Math.sin(timeRef.current * 0.5 + i) * 0.05;
      }
      pos.needsUpdate = true;

      points.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.18}
        vertexColors
        map={texture}
        transparent
        depthWrite={false}
        opacity={0.9}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function GalaxyScene() {
  return (
    <div style={{ width: "100vw", height: "100vh", background: "none" }}>
      <Canvas camera={{ position: [0, 5, 25], fov: 60 }}>
        <ambientLight intensity={0.2} />
        <pointLight position={[0, 0, 0]} intensity={3} color="#ffae33" />
        <RotatingGalaxy />
        {/* OrbitControls eemaldatud – kaamera on nüüd lukus */}
      </Canvas>
    </div>
  );
}