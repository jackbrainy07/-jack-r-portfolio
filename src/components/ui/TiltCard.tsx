import { useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface TiltCardProps {
  children: ReactNode
  className?: string
  glowColor?: string
  intensity?: number
}

export function TiltCard({
  children,
  className = '',
  glowColor = 'rgba(109, 145, 151, 0.16)',
  intensity = 6,
}: TiltCardProps) {
  const reducedMotion = useReducedMotion()
  const cardRef = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState(
    'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
  )
  const [spot, setSpot] = useState({ x: 50, y: 50, opacity: 0 })

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rotateY = (px - 0.5) * intensity * 2
    const rotateX = (0.5 - py) * intensity * 2

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01,1.01,1.01)`,
    )
    setSpot({ x: px * 100, y: py * 100, opacity: 1 })
  }

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)')
    setSpot((prev) => ({ ...prev, opacity: 0 }))
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={reducedMotion ? undefined : { transform, transformStyle: 'preserve-3d' }}
      className={`relative transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {!reducedMotion && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: spot.opacity,
            background: `radial-gradient(340px circle at ${spot.x}% ${spot.y}%, ${glowColor}, transparent 70%)`,
          }}
        />
      )}
      {children}
    </div>
  )
}
