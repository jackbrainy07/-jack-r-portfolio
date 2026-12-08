import { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { SculptureViewMode } from '../../data/portfolioData'

interface MechatronicSculptureProps {
  mode: SculptureViewMode
  scrollProgress?: number
  reducedMotion?: boolean
  onPulse?: () => void
  scale?: number
}

const TRACE_ANGLES = [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2]
const CORNER_STANDOFFS: Array<[number, number]> = [
  [-0.58, 0.58],
  [0.58, 0.58],
  [-0.58, -0.58],
  [0.58, -0.58],
]

export function MechatronicSculpture({
  mode,
  scrollProgress = 0,
  reducedMotion = false,
  onPulse,
  scale = 1,
}: MechatronicSculptureProps) {
  const rootRef = useRef<THREE.Group>(null)
  const coreGroupRef = useRef<THREE.Group>(null)
  const frontGlassRef = useRef<THREE.Group>(null)
  const rearGlassRef = useRef<THREE.Group>(null)
  const outerRingRef = useRef<THREE.Group>(null)
  const midRingRef = useRef<THREE.Group>(null)
  const innerRingRef = useRef<THREE.Group>(null)
  const bracketsRef = useRef<Array<THREE.Group | null>>([])

  const [hovered, setHovered] = useState(false)
  const pulseRef = useRef(0)
  const explodeRef = useRef(0)
  const spinBoostRef = useRef(0)

  const bracketAngles = useMemo(() => Array.from({ length: 4 }, (_, i) => (i / 4) * Math.PI * 2 + Math.PI / 4), [])
  const pinOffsets = useMemo(() => Array.from({ length: 6 }, (_, i) => -0.3 + i * 0.12), [])

  const isBlueprint = mode === 'blueprint'

  const handleClick = () => {
    pulseRef.current = 1
    spinBoostRef.current = 1
    onPulse?.()
  }

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const elapsed = state.clock.elapsedTime

    // Smoothly interpolate explode and pulse states
    const targetExplode = mode === 'exploded' ? 1 : 0
    explodeRef.current = THREE.MathUtils.lerp(explodeRef.current, targetExplode, reducedMotion ? 1 : 0.07)
    const ex = explodeRef.current

    pulseRef.current = THREE.MathUtils.lerp(pulseRef.current, hovered ? 0.25 : 0, reducedMotion ? 1 : 0.07)
    spinBoostRef.current = THREE.MathUtils.lerp(spinBoostRef.current, 0, reducedMotion ? 1 : 0.04)

    if (rootRef.current) {
      const floatY = reducedMotion ? 0 : Math.sin(elapsed * 0.95) * 0.08
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        floatY - scrollProgress * 0.25,
        reducedMotion ? 1 : 0.08,
      )

      const pointerX = reducedMotion ? 0 : state.pointer.x * 0.36
      const pointerY = reducedMotion ? 0 : -state.pointer.y * 0.22
      const targetRotY = pointerX + scrollProgress * Math.PI * 0.45
      const targetRotX = pointerY + scrollProgress * 0.18

      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        reducedMotion ? 0.25 : 0.055,
      )
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        reducedMotion ? 0.25 : 0.055,
      )
    }

    // Glass layers separate cleanly in exploded mode
    if (frontGlassRef.current) {
      frontGlassRef.current.position.z = THREE.MathUtils.lerp(
        frontGlassRef.current.position.z,
        0.16 + ex * 0.56,
        reducedMotion ? 1 : 0.08,
      )
    }
    if (rearGlassRef.current) {
      rearGlassRef.current.position.z = THREE.MathUtils.lerp(
        rearGlassRef.current.position.z,
        -0.16 - ex * 0.56,
        reducedMotion ? 1 : 0.08,
      )
    }

    // Core subtle scale response on click pulse
    if (coreGroupRef.current) {
      const targetScale = 1 + pulseRef.current * 0.045
      const s = THREE.MathUtils.lerp(coreGroupRef.current.scale.x, targetScale, reducedMotion ? 1 : 0.1)
      coreGroupRef.current.scale.setScalar(s)
    }

    // Floating metal gimbal rings
    const motionMult = reducedMotion ? 0 : 1 + spinBoostRef.current * 1.6
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.14 * motionMult
      outerRingRef.current.rotation.x = Math.PI * 0.34 + (reducedMotion ? 0 : Math.sin(elapsed * 0.42) * 0.06)
      outerRingRef.current.scale.setScalar(1 + ex * 0.18)
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.y -= dt * 0.2 * motionMult
      midRingRef.current.rotation.z = -Math.PI * 0.24 + (reducedMotion ? 0 : Math.cos(elapsed * 0.38) * 0.07)
      midRingRef.current.scale.setScalar(1 + ex * 0.12)
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x += dt * 0.22 * motionMult
      innerRingRef.current.rotation.y += dt * 0.1 * motionMult
      innerRingRef.current.scale.setScalar(1 + ex * 0.07)
    }

    // Articulated corner stator fins
    bracketsRef.current.forEach((bracket, idx) => {
      if (!bracket) return
      const angle = bracketAngles[idx] + (reducedMotion ? 0 : elapsed * 0.09)
      const r = 1.06 + ex * 0.42
      bracket.position.x = Math.cos(angle) * r
      bracket.position.y = Math.sin(angle) * r
      bracket.position.z = reducedMotion ? 0 : Math.sin(elapsed * 1.1 + idx) * 0.04
      bracket.rotation.z = angle - Math.PI / 2
    })
  })

  return (
    <group
      ref={rootRef}
      scale={scale}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHovered(true)
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        setHovered(false)
        document.body.style.cursor = 'auto'
      }}
      onClick={(e) => {
        e.stopPropagation()
        handleClick()
      }}
    >
      {/* Central PCB & Silicon-Electronic Core */}
      <group ref={coreGroupRef}>
        {/* Matte Deep-Teal PCB Substrate Plate */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.28, 1.28, 0.08]} />
          <meshStandardMaterial
            color="#2F575D"
            metalness={0.28}
            roughness={0.48}
            wireframe={isBlueprint}
            envMapIntensity={1.25}
          />
        </mesh>

        {/* Machined Charcoal Titanium Frame Bezel */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.34, 1.34, 0.05]} />
          <meshStandardMaterial
            color="#28363D"
            metalness={0.86}
            roughness={0.24}
            wireframe={isBlueprint}
            envMapIntensity={1.6}
          />
        </mesh>

        {/* Raised Circuit Trace Bus Lines (4 Cardinal Channels) */}
        {TRACE_ANGLES.map((ang, i) => (
          <group key={`trace-${i}`} rotation={[0, 0, ang]}>
            <mesh position={[0, 0.42, 0.046]}>
              <boxGeometry args={[0.045, 0.36, 0.014]} />
              <meshStandardMaterial
                color="#99AEAD"
                metalness={0.9}
                roughness={0.18}
                envMapIntensity={1.8}
              />
            </mesh>
            <mesh position={[-0.08, 0.41, 0.046]}>
              <boxGeometry args={[0.018, 0.32, 0.012]} />
              <meshStandardMaterial
                color="#658B6F"
                metalness={0.85}
                roughness={0.22}
              />
            </mesh>
            <mesh position={[0.08, 0.41, 0.046]}>
              <boxGeometry args={[0.018, 0.32, 0.012]} />
              <meshStandardMaterial
                color="#658B6F"
                metalness={0.85}
                roughness={0.22}
              />
            </mesh>
            {/* Solder Pad Via */}
            <mesh position={[0, 0.6, 0.048]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.028, 0.028, 0.016, 20]} />
              <meshStandardMaterial color="#DEE1DD" metalness={0.92} roughness={0.15} />
            </mesh>
          </group>
        ))}

        {/* IC Pin Headers along Top & Bottom Edges */}
        {pinOffsets.map((offset, idx) => (
          <group key={`pins-${idx}`}>
            <mesh position={[offset, 0.28, 0.05]}>
              <boxGeometry args={[0.028, 0.07, 0.02]} />
              <meshStandardMaterial color="#C4CDC1" metalness={0.92} roughness={0.16} />
            </mesh>
            <mesh position={[offset, -0.28, 0.05]}>
              <boxGeometry args={[0.028, 0.07, 0.02]} />
              <meshStandardMaterial color="#C4CDC1" metalness={0.92} roughness={0.16} />
            </mesh>
            <mesh position={[0.28, offset, 0.05]}>
              <boxGeometry args={[0.07, 0.028, 0.02]} />
              <meshStandardMaterial color="#C4CDC1" metalness={0.92} roughness={0.16} />
            </mesh>
            <mesh position={[-0.28, offset, 0.05]}>
              <boxGeometry args={[0.07, 0.028, 0.02]} />
              <meshStandardMaterial color="#C4CDC1" metalness={0.92} roughness={0.16} />
            </mesh>
          </group>
        ))}

        {/* Central Ceramic IC Package + Brushed Heat Spreader */}
        <mesh position={[0, 0, 0.055]} castShadow>
          <boxGeometry args={[0.48, 0.48, 0.045]} />
          <meshStandardMaterial
            color="#28363D"
            metalness={0.55}
            roughness={0.35}
            wireframe={isBlueprint}
          />
        </mesh>
        <mesh position={[0, 0, 0.082]}>
          <boxGeometry args={[0.32, 0.32, 0.022]} />
          <meshStandardMaterial
            color="#C4CDC1"
            metalness={0.92}
            roughness={0.18}
            envMapIntensity={1.9}
          />
        </mesh>
        {/* Subtle Sage Microcontroller Status Indicator */}
        <mesh position={[0.1, 0.1, 0.096]}>
          <cylinderGeometry args={[0.022, 0.022, 0.008, 16]} />
          <meshStandardMaterial
            color="#658B6F"
            emissive="#658B6F"
            emissiveIntensity={hovered ? 1.1 : 0.45}
          />
        </mesh>
      </group>

      {/* Front Architectural Glass Layer */}
      <group ref={frontGlassRef} position={[0, 0, 0.16]}>
        <mesh>
          <boxGeometry args={[1.44, 1.44, 0.032]} />
          <meshPhysicalMaterial
            color="#DEE1DD"
            roughness={0.07}
            metalness={0.04}
            clearcoat={1}
            clearcoatRoughness={0.06}
            ior={1.52}
            reflectivity={0.92}
            transparent
            opacity={isBlueprint ? 0.14 : 0.28}
            envMapIntensity={2.2}
          />
        </mesh>
        {/* Crisp Frosted Edge Hairline */}
        <mesh>
          <boxGeometry args={[1.45, 1.45, 0.034]} />
          <meshBasicMaterial
            color="#99AEAD"
            wireframe
            transparent
            opacity={isBlueprint ? 0.55 : 0.22}
          />
        </mesh>
        {/* 4 Brushed Metal Corner Standoffs */}
        {CORNER_STANDOFFS.map(([x, y], idx) => (
          <mesh key={`f-standoff-${idx}`} position={[x, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.036, 0.036, 0.075, 20]} />
            <meshStandardMaterial color="#C4CDC1" metalness={0.92} roughness={0.18} />
          </mesh>
        ))}
      </group>

      {/* Rear Architectural Glass Layer */}
      <group ref={rearGlassRef} position={[0, 0, -0.16]}>
        <mesh>
          <boxGeometry args={[1.44, 1.44, 0.032]} />
          <meshPhysicalMaterial
            color="#99AEAD"
            roughness={0.09}
            metalness={0.05}
            clearcoat={1}
            clearcoatRoughness={0.08}
            ior={1.5}
            transparent
            opacity={isBlueprint ? 0.12 : 0.24}
            envMapIntensity={2.0}
          />
        </mesh>
        {CORNER_STANDOFFS.map(([x, y], idx) => (
          <mesh key={`r-standoff-${idx}`} position={[x, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.036, 0.036, 0.075, 20]} />
            <meshStandardMaterial color="#6D9197" metalness={0.9} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* 4 Machined Stator Brackets around Core */}
      {bracketAngles.map((_, idx) => (
        <group
          key={`bracket-${idx}`}
          ref={(el) => {
            bracketsRef.current[idx] = el
          }}
        >
          <mesh castShadow>
            <boxGeometry args={[0.14, 0.42, 0.07]} />
            <meshStandardMaterial
              color="#28363D"
              metalness={0.88}
              roughness={0.22}
              wireframe={isBlueprint}
              envMapIntensity={1.6}
            />
          </mesh>
          <mesh position={[0, 0, 0.038]}>
            <boxGeometry args={[0.03, 0.28, 0.012]} />
            <meshStandardMaterial color="#658B6F" metalness={0.7} roughness={0.28} />
          </mesh>
        </group>
      ))}

      {/* Outer Floating Metal Gimbal Ring — Brushed Mist Titanium */}
      <group ref={outerRingRef}>
        <mesh castShadow>
          <torusGeometry args={[1.68, 0.032, 24, 128]} />
          <meshStandardMaterial
            color="#C4CDC1"
            metalness={0.92}
            roughness={0.18}
            wireframe={isBlueprint}
            envMapIntensity={1.9}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[1.68, 0.01, 12, 128]} />
          <meshStandardMaterial color="#658B6F" metalness={0.75} roughness={0.25} />
        </mesh>
        {TRACE_ANGLES.map((ang, i) => (
          <mesh
            key={`vernier-${i}`}
            position={[Math.cos(ang) * 1.68, Math.sin(ang) * 1.68, 0]}
            rotation={[0, 0, ang]}
          >
            <boxGeometry args={[0.09, 0.06, 0.075]} />
            <meshStandardMaterial color="#28363D" metalness={0.86} roughness={0.22} />
          </mesh>
        ))}
      </group>

      {/* Middle Floating Metal Ring — Deep Anodized Teal */}
      <group ref={midRingRef}>
        <mesh castShadow>
          <torusGeometry args={[1.4, 0.022, 20, 112]} />
          <meshStandardMaterial
            color="#2F575D"
            metalness={0.88}
            roughness={0.22}
            wireframe={isBlueprint}
            envMapIntensity={1.7}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[1.36, 0.008, 10, 112]} />
          <meshStandardMaterial color="#99AEAD" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Inner Floating Ring — Coastal Slate Teal */}
      <group ref={innerRingRef}>
        <mesh>
          <torusGeometry args={[1.15, 0.014, 16, 96]} />
          <meshStandardMaterial
            color="#6D9197"
            metalness={0.88}
            roughness={0.22}
            wireframe={isBlueprint}
            envMapIntensity={1.75}
          />
        </mesh>
      </group>
    </group>
  )
}
