'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMemo, useRef, useEffect, useState } from 'react'

/** Tähe tekstuur ühe punkti jaoks (sama mis sul algselt) */
function createCircleTexture() {
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(canvas)
  tex.generateMipmaps = false
  tex.minFilter = THREE.LinearFilter
  tex.magFilter = THREE.LinearFilter
  return tex
}

/** Ühtlane idle ajastus kõikides brauserites */
function onIdle(cb: () => void) {
  // @ts-ignore
  if (typeof requestIdleCallback === 'function') requestIdleCallback(cb, { timeout: 1500 })
  else requestAnimationFrame(() => setTimeout(cb, 0))
}

function RotatingGalaxy({
  particles,
  amp = 0.05,
  rotSpeed = 0.05,
}: {
  particles: number
  amp?: number
  rotSpeed?: number
}) {
  const pointsRef = useRef<THREE.Points>(null!)
  const geometryRef = useRef<THREE.BufferGeometry>(null!)
  const timeRef = useRef(0)

  const { positions, basePositions, colors, texture } = useMemo(() => {
    const positions = new Float32Array(particles * 3)
    const basePositions = new Float32Array(particles * 3)
    const colors = new Float32Array(particles * 3)

    const colorInside = new THREE.Color('#ff8c00')
    const colorOutside = new THREE.Color('#a020f0')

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
      const mixed = colorInside.clone().lerp(colorOutside, t)
      if (radius < 5) mixed.multiplyScalar(2.0)

      colors[i3] = mixed.r
      colors[i3 + 1] = mixed.g
      colors[i3 + 2] = mixed.b
    }

    return { positions, basePositions, colors, texture: createCircleTexture() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [particles])

  useEffect(() => {
    const geom = geometryRef.current
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    return () => {
      // cleanup
      geom.dispose()
      texture.dispose()
    }
  }, [positions, colors, texture])

  useFrame((_, delta) => {
    timeRef.current += delta
    const posAttr = geometryRef.current.getAttribute('position') as THREE.BufferAttribute
    const arr = posAttr.array as Float32Array

    // NB: jääme sinu originaalse liikumise juurde (CPU loop)
    for (let i = 0, n = posAttr.count; i < n; i++) {
      const i3 = i * 3
      const baseX = basePositions[i3]
      const baseY = basePositions[i3 + 1]
      const baseZ = basePositions[i3 + 2]

      arr[i3] = baseX + Math.sin(timeRef.current + i) * amp
      arr[i3 + 1] = baseY + Math.cos(timeRef.current * 0.7 + i) * amp
      arr[i3 + 2] = baseZ + Math.sin(timeRef.current * 0.5 + i) * amp
    }

    posAttr.needsUpdate = true
    if (pointsRef.current) pointsRef.current.rotation.y += delta * rotSpeed
  })

  return (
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
  // HOOKID ALATI ÜLEVAL (vältimaks Chrome'i “Rendered more hooks…”)
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640
  const cameraSettings = useMemo(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 640) {
      return { position: [0, 5, 17] as [number, number, number], fov: 65 }
    }
    return { position: [0, 5, 15] as [number, number, number], fov: 60 }
  }, [])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    onIdle(() => setReady(true))
  }, [])

  if (!ready) return null

  return (
    <div className="w-full h-full">
      <Canvas
        camera={cameraSettings}
        // Sinu efekt on pidev -> jätame always
        frameloop="always"
        // piirame retina ülekulu
        dpr={[1, 1.5]}
        // EI kasuta varjusid ega sügavust; odavam kontekst
        shadows={false}
        gl={{
          alpha: true,
          antialias: false,
          depth: false,
          stencil: false,
          powerPreference: 'high-performance',
          failIfMajorPerformanceCaveat: true,
        }}
        style={{ width: '100%', height: '100%', background: 'transparent' }}
      >
        {/* Tuled pole vajalikud pointsMateriali puhul → eemaldatud */}
        <RotatingGalaxy particles={isMobile ? 9000 : 15000} />
      </Canvas>
    </div>
  )
}
