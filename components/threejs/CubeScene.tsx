'use client'

import React, { useRef, useMemo, type JSX } from 'react'
import * as THREE from 'three'
import { Canvas } from '@react-three/fiber'
import { RoundedBox, OrbitControls } from '@react-three/drei'

const spacing = 1.05

function CubeCluster() {
  const cubesRef = useRef<THREE.Mesh[]>([])

  const cubes = useMemo(() => {
    const result: JSX.Element[] = []
    let index = 0

    for (let x = 0; x < 3; x++) {
      for (let y = 0; y < 3; y++) {
        for (let z = 0; z < 3; z++) {
          const position: [number, number, number] = [
            (x - 1) * spacing,
            (y - 1) * spacing,
            (z - 1) * spacing
          ]

          result.push(
            <RoundedBox
              key={`${x}-${y}-${z}`}
              args={[0.9, 0.9, 0.9]}
              radius={0.12}
              smoothness={6}
              position={position}
              ref={(el) => {
                if (el) cubesRef.current[index] = el
              }}
            >
              <meshPhysicalMaterial
                attach="material"
                color="#240446"
                roughness={0.05}
                metalness={0.9}
                clearcoat={1}
                clearcoatRoughness={0.1}
                transmission={0.8}
                thickness={0.5}
                ior={1.4}
                envMapIntensity={1.5}
                transparent
                opacity={1}
                depthWrite
              />
            </RoundedBox>
          )

          index++
        }
      }
    }

    return result
  }, [])

  return <>{cubes}</>
}

function PurpleLights() {
  return (
    <>
      <directionalLight color={0xff55ff} intensity={20.2} position={[3, 5, 2]} />
      <directionalLight color={0xff55ff} intensity={20.8} position={[-4, 3, -2]} />
      <directionalLight color={0xff55ff} intensity={20.6} position={[2, -5, 3]} />
      <directionalLight color={0x9b99dd} intensity={20.4} position={[-3, 4, 5]} />
      <directionalLight color={0xcf57bb} intensity={20.4} position={[5, -3, -4]} />
    </>
  )
}

export default function CubeScene() {
  return (
    <Canvas
      camera={{ position: [6, 6, 6], fov: 50, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%" }}   // ⬅️ mitte 100vh
      className="block"
    >
      <ambientLight intensity={0.2} />
      <PurpleLights />
      {/* ⬇️ nihuta mudelit veidi üles */}
      <group position={[0, 0.6, 0]}>
        <CubeCluster />
      </group>
      <OrbitControls enableZoom={false} />
    </Canvas>
  );
}


