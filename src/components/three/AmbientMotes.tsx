import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface AmbientMotesProps {
  count?: number
  spread?: number
  reducedMotion?: boolean
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute float aPhase;
  attribute float aMix;
  varying float vAlpha;
  varying float vMix;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.25 + aPhase) * 0.16;
    pos.x += cos(uTime * 0.18 + aPhase * 1.2) * 0.12;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * uPixelRatio * (14.0 / max(-mvPosition.z, 1.0));
    vAlpha = 0.22 + 0.28 * (0.5 + 0.5 * sin(uTime * 0.7 + aPhase));
    vMix = aMix;
  }
`

const fragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vAlpha;
  varying float vMix;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float soft = pow(1.0 - dist * 2.0, 2.2);
    vec3 col = mix(uColorA, uColorB, vMix);
    gl_FragColor = vec4(col, soft * vAlpha);
  }
`

export function AmbientMotes({
  count = 180,
  spread = 12,
  reducedMotion = false,
}: AmbientMotesProps) {
  const pointsRef = useRef<THREE.Points>(null)
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  const { geometry, uniforms } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const scales = new Float32Array(count)
    const phases = new Float32Array(count)
    const mixAttr = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      const r1 = seededRandom(i * 5 + 1)
      const r2 = seededRandom(i * 5 + 2)
      const r3 = seededRandom(i * 5 + 3)
      const r4 = seededRandom(i * 5 + 4)
      const r5 = seededRandom(i * 5 + 5)

      const radius = 2.6 + r1 * (spread * 0.5)
      const theta = r2 * Math.PI * 2
      const phi = Math.acos(2 * r3 - 1)

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = (r4 - 0.5) * spread * 0.65
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)

      scales[i] = 0.75 + r5 * 1.65
      phases[i] = r2 * Math.PI * 2
      mixAttr[i] = r1
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1))
    geo.setAttribute('aMix', new THREE.BufferAttribute(mixAttr, 1))

    const uni = {
      uTime: { value: 0 },
      uPixelRatio: {
        value: Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 2),
      },
      uColorA: { value: new THREE.Color('#C4CDC1') },
      uColorB: { value: new THREE.Color('#6D9197') },
    }

    return { geometry: geo, uniforms: uni }
  }, [count, spread])

  useFrame((state, delta) => {
    if (reducedMotion) return
    const dt = Math.min(delta, 0.05)
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += dt
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y += dt * 0.015
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        state.pointer.y * 0.05,
        0.03,
      )
    }
  })

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </points>
  )
}
