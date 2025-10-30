'use client';

import React, {
  useRef,
  useMemo,
  useLayoutEffect,
  useState,
  type JSX,
} from 'react';
import * as THREE from 'three';
import { Canvas, useThree } from '@react-three/fiber';
import { RoundedBox, OrbitControls } from '@react-three/drei';

const spacing = 1.05;

/* === Kuubikute klaster === */
function CubeCluster() {
  const cubesRef = useRef<THREE.Mesh[]>([]);

  const cubes = useMemo(() => {
    const result: JSX.Element[] = [];
    let index = 0;

    for (let x = 0; x < 3; x++) {
      for (let y = 0; y < 3; y++) {
        for (let z = 0; z < 3; z++) {
          const position: [number, number, number] = [
            (x - 1) * spacing,
            (y - 1) * spacing,
            (z - 1) * spacing,
          ];

          result.push(
            <RoundedBox
              key={`${x}-${y}-${z}`}
              args={[0.9, 0.9, 0.9]}
              radius={0.12}
              smoothness={6}
              position={position}
              ref={(el) => {
                if (el) cubesRef.current[index] = el;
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
          );
          index++;
        }
      }
    }
    return result;
  }, []);

  return <>{cubes}</>;
}

/* === Valgus === */
function PurpleLights() {
  return (
    <>
      <directionalLight color={0xff55ff} intensity={20.2} position={[3, 5, 2]} />
      <directionalLight color={0xff55ff} intensity={20.8} position={[-4, 3, -2]} />
      <directionalLight color={0xff55ff} intensity={20.6} position={[2, -5, 3]} />
      <directionalLight color={0x9b99dd} intensity={20.4} position={[-3, 4, 5]} />
      <directionalLight color={0xcf57bb} intensity={20.4} position={[5, -3, -4]} />
    </>
  );
}

/* === Kaamera sobitamine === */
function distanceToFit(
  boundingRadius: number,
  vFovDeg: number,
  aspect: number,
  buffer: number
) {
  const vFov = THREE.MathUtils.degToRad(vFovDeg);
  const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);

  const distV = boundingRadius / Math.sin(vFov / 2);
  const distH = boundingRadius / Math.sin(hFov / 2);

  return Math.max(distV, distH) * buffer;
}

function AutoFrame({ targetRef }: { targetRef: React.RefObject<THREE.Object3D | null> }) {
  const { camera, size } = useThree();

  useLayoutEffect(() => {
    const root = targetRef.current;
    if (!root) return;

    const box = new THREE.Box3().setFromObject(root);
    const sizeVec = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(sizeVec);
    box.getCenter(center);

    const radius = 0.5 * Math.max(sizeVec.x, sizeVec.y, sizeVec.z);
    const persp = camera as THREE.PerspectiveCamera;

    const isMobile = size.width < 640;
    const buffer = isMobile ? 2.1 : 2.3;
    const dist = distanceToFit(radius, persp.fov, persp.aspect, buffer);

    const dir = new THREE.Vector3(1, 1, 1).normalize();
    const pos = center.clone().add(dir.multiplyScalar(dist));

    persp.position.copy(pos);
    persp.near = Math.max(0.01, dist / 100);
    persp.far = dist * 100;
    persp.updateProjectionMatrix();
  }, [camera, size.width, size.height, targetRef]);

  return null;
}

/* === Põhikomp: Mobile-only "Rotate" + Scroll Overlay === */
export default function CubeScene() {
  const groupRef = useRef<THREE.Object3D | null>(null);

  // tuvastame mobiili ainult kliendis (SSR-safe)
  const isMobile = useMemo(
    () => typeof window !== 'undefined' && window.innerWidth < 640,
    []
  );

  // rotate režiim ainult mobiilis; desktopil pole seda vaja
  const [rotateEnabled, setRotateEnabled] = useState(false);

  const vibrate = (ms: number) => {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        // @ts-ignore
        navigator.vibrate(ms);
      } catch {}
    }
  };

  const toggleRotate = () => {
    setRotateEnabled((prev) => {
      const next = !prev;
      vibrate(15);
      return next;
    });
  };

  // OrbitControls:
  // - desktopil: ALATI true (nagu enne)
  // - mobiilis: true ainult rotate-režiimis
  const controlsEnabled = isMobile ? rotateEnabled : true;

  return (
    <div className="relative w-full h-full">
      {/* Mobile-only režiimi nupp */}
      {isMobile && (
        <>
          <button
            type="button"
            onClick={toggleRotate}
            aria-pressed={rotateEnabled}
            title={rotateEnabled ? 'Exit rotate mode' : 'Rotate the cube'}
            className={[
              'absolute z-30 right-3 bottom-3',
              'rounded-full px-4 py-2 text-xs font-medium',
              'backdrop-blur-md border',
              rotateEnabled
                ? 'bg-white/90 text-black border-white/30'
                : 'bg-white/10 text-white border-white/20',
              'transition-colors'
            ].join(' ')}
          >
            {rotateEnabled ? 'Done' : 'Rotate'}
          </button>

          {!rotateEnabled && (
            <div className="pointer-events-none absolute z-30 right-3 bottom-14 text-[10px] text-white/70">
              Tap “Rotate” to move cube
            </div>
          )}
        </>
      )}

      {/* ⬇️ SCROLL OVERLAY — ainult mobiilis JA ainult siis, kui rotate pole sees.
          See on läbipaistev kiht canvase kohal, millel pole ühtegi handlerit.
          Selle peal sõrmega swipedes brauser kerib lehte normaalselt.
       */}
      {isMobile && !rotateEnabled && (
        <div
          className="absolute inset-0 z-20 touch-pan-y"
          // kindluse mõttes
          style={{ background: 'transparent' }}
        />
      )}

      <Canvas
        camera={{ position: [6, 6, 6], fov: 50, near: 0.1, far: 40 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
        style={{ width: '100%', height: '100%' }}
        // NB: canvasele ei pane touch-none; seda haldab overlay.
        className="block"
      >
        <ambientLight intensity={0.2} />
        <PurpleLights />

        <group ref={groupRef as React.MutableRefObject<THREE.Object3D>}>
          <CubeCluster />
        </group>

        <AutoFrame targetRef={groupRef} />

        <OrbitControls
          enabled={controlsEnabled}
          enableZoom={false}
          enablePan={false}
          target={[0, 0, 0]}
          minPolarAngle={0}
          maxPolarAngle={Math.PI}
          enableDamping
          dampingFactor={0.08}
          rotateSpeed={0.9}
          touches={{ ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN }}
          mouseButtons={{
            LEFT: THREE.MOUSE.ROTATE,
            MIDDLE: THREE.MOUSE.DOLLY,
            RIGHT: THREE.MOUSE.PAN,
          }}
        />
      </Canvas>
    </div>
  );
}
