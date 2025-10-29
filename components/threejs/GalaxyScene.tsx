'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMemo, useRef, useEffect } from 'react'

/** Tähe tekstuur ühe punkti jaoks */
function createCircleTexture() {
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, size, size)
  return new THREE.CanvasTexture(canvas)
}

function RotatingGalaxy() {
  const pointsRef = useRef<THREE.Points>(null!)
  const geometryRef = useRef<THREE.BufferGeometry>(null!)
  const timeRef = useRef(0)

  const { positions, basePositions, colors, texture } = useMemo(() => {
    const particles = 15000
    const positions = new Float32Array(particles * 3)
    const basePositions = new Float32Array(particles * 3)
    const colors = new Float32Array(particles * 3)

    const colorInside = new THREE.Color('#ff8c00') // oranž
    const colorOutside = new THREE.Color('#a020f0') // lilla

    for (let i = 0; i < particles; i++) {
      const radius = Math.random() * 20
      const spinAngle = radius * 1.5
      const branchAngle = ((i % 5) / 5) * Math.PI * 2
      const spread = 0.2 + radius * 0.05

      const randomX = (Math.random() - 0.5) * spread
      const randomY = (Math.random() - 0.5) * spread
      const randomZ = (Math.random() - 0.5) * spread

      const x = Math.cos(branchAngle + spinAngle) * radius + randomX
      const y = randomY * 0.5
      const z = Math.sin(branchAngle + spinAngle) * radius + randomZ

      const i3 = i * 3
      positions[i3] = x
      positions[i3 + 1] = y
      positions[i3 + 2] = z

      basePositions[i3] = x
      basePositions[i3 + 1] = y
      basePositions[i3 + 2] = z

      const t = radius / 15
      const mixedColor = colorInside.clone().lerp(colorOutside, t)
      if (radius < 5) mixedColor.multiplyScalar(2.0)

      colors[i3] = mixedColor.r
      colors[i3 + 1] = mixedColor.g
      colors[i3 + 2] = mixedColor.b
    }

    return { positions, basePositions, colors, texture: createCircleTexture() }
  }, [])

  useEffect(() => {
    geometryRef.current.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometryRef.current.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  }, [positions, colors])

  useFrame((_, delta) => {
    timeRef.current += delta
    const posAttr = geometryRef.current.getAttribute('position') as THREE.BufferAttribute

    for (let i = 0; i < posAttr.count; i++) {
      const i3 = i * 3
      const baseX = basePositions[i3]
      const baseY = basePositions[i3 + 1]
      const baseZ = basePositions[i3 + 2]

      posAttr.array[i3] = baseX + Math.sin(timeRef.current + i) * 0.05
      posAttr.array[i3 + 1] = baseY + Math.cos(timeRef.current * 0.7 + i) * 0.05
      posAttr.array[i3 + 2] = baseZ + Math.sin(timeRef.current * 0.5 + i) * 0.05
    }

    posAttr.needsUpdate = true
    pointsRef.current.rotation.y += delta * 0.05
  })

  return (
    // ✅ Nihutame tähtede süsteemi üles (Y = 2) -> näeb kastis kõrgem välja
    <points ref={pointsRef} position={[0, 1.5, 0]}>
      <bufferGeometry ref={geometryRef} />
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
  )
}

export default function GalaxyScene() {
  // 📱 Telefoni jaoks veidi "zoom out": suurem FOV ja kaugem z
  const cameraSettings = useMemo(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 640) {
      return { position: [0, 5, 17] as [number, number, number], fov: 65 } // mobile
    }
    return { position: [0, 5, 15] as [number, number, number], fov: 60 } // desktop/tablet (originaal)
  }, [])

  return (
    <div className="w-full h-full">
      <Canvas
        camera={cameraSettings} // ✅ responsive kaamera
        gl={{ alpha: true }}
        style={{ width: '100%', height: '100%', background: 'transparent' }}
      >
        <ambientLight intensity={0.2} />
        <pointLight position={[0, 0, 0]} intensity={3} color="#ffae33" />
        <RotatingGalaxy />
      </Canvas>
    </div>
  )
}
