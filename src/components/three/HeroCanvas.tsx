import { useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import type { SculptureViewMode } from '../../data/portfolioData'
import { isWebGLAvailable } from '../../utils/webgl'
import { SculptureFallback, WebGLErrorBoundary } from '../ui/WebGLErrorBoundary'
import { AmbientMotes } from './AmbientMotes'
import { MechatronicSculpture } from './MechatronicSculpture'

interface HeroCanvasProps {
  mode: SculptureViewMode
  scrollProgress: number
  reducedMotion: boolean
  onPulse?: () => void
}

function SculptureStage({
  mode,
  scrollProgress,
  reducedMotion,
  onPulse,
}: HeroCanvasProps) {
  const { size } = useThree()
  const isDesktop = size.width >= 1024
  const xPos = isDesktop ? 0.95 : 0
  const yPos = isDesktop ? 0.04 : 0.15
  const sculptureScale = isDesktop ? 1.02 : 0.78

  return (
    <group position={[xPos, yPos, 0]}>
      <MechatronicSculpture
        mode={mode}
        scrollProgress={scrollProgress}
        reducedMotion={reducedMotion}
        onPulse={onPulse}
        scale={sculptureScale}
      />
      <ContactShadows
        position={[0, -2.05, 0]}
        opacity={0.46}
        scale={6.5}
        blur={2.6}
        far={4}
        color="#1b262b"
      />
    </group>
  )
}

function HeroCameraRig({
  scrollProgress,
  reducedMotion,
}: {
  scrollProgress: number
  reducedMotion: boolean
}) {
  useFrame((state) => {
    if (reducedMotion) return
    const targetX = state.pointer.x * 0.25
    const targetY = 0.15 + state.pointer.y * 0.18 - scrollProgress * 0.4
    const targetZ = 5.4 + scrollProgress * 0.8

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.035)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.035)
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.035)
    state.camera.lookAt(0, -scrollProgress * 0.15, 0)
  })
  return null
}

export function HeroCanvas({
  mode,
  scrollProgress,
  reducedMotion,
  onPulse,
}: HeroCanvasProps) {
  const [webglReady] = useState(() => isWebGLAvailable())

  if (!webglReady) {
    return <SculptureFallback />
  }

  return (
    <WebGLErrorBoundary fallback={<SculptureFallback />}>
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.15, 5.4], fov: 40, near: 0.1, far: 45 }}
        gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
        className="h-full w-full"
      >
        <color attach="background" args={['#28363D']} />
        <fog attach="fog" args={['#28363D', 7.5, 18]} />

        <HeroCameraRig scrollProgress={scrollProgress} reducedMotion={reducedMotion} />

        {/* Soft architectural studio softbox reflections — strictly within portfolio palette */}
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 5, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#DEE1DD"
              scale={[8, 3, 1]}
              position={[4, 3.5, 2]}
            />
            <Lightformer
              form="rect"
              intensity={1.9}
              color="#99AEAD"
              scale={[8, 2.5, 1]}
              position={[-4, -2, 2]}
            />
            <Lightformer
              form="ring"
              intensity={1.4}
              color="#C4CDC1"
              scale={[5, 5, 1]}
              position={[0, 5, 0]}
              rotation={[Math.PI / 2, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.2}
              color="#658B6F"
              scale={[5, 2, 1]}
              position={[0, -4, -3]}
            />
          </group>
        </Environment>

        {/* Balanced studio lighting */}
        <ambientLight intensity={0.42} color="#DEE1DD" />
        <directionalLight
          position={[4.5, 6, 5]}
          intensity={2.1}
          color="#DEE1DD"
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-3.5, 2, 3]} intensity={9} color="#99AEAD" distance={11} />
        <pointLight position={[3.5, -2, 2.5]} intensity={8} color="#658B6F" distance={10} />
        <pointLight position={[0, -3, -2]} intensity={5} color="#6D9197" distance={9} />

        {/* Mechanical-electronic sculpture */}
        <SculptureStage
          mode={mode}
          scrollProgress={scrollProgress}
          reducedMotion={reducedMotion}
          onPulse={onPulse}
        />

        <AmbientMotes count={160} spread={12} reducedMotion={reducedMotion} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping={!reducedMotion}
          dampingFactor={0.05}
          rotateSpeed={0.6}
          minPolarAngle={Math.PI * 0.25}
          maxPolarAngle={Math.PI * 0.75}
        />
      </Canvas>
    </WebGLErrorBoundary>
  )
}

export default HeroCanvas
