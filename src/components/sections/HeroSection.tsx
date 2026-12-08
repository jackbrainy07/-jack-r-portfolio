import { lazy, Suspense, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, Boxes, Compass, Layers, MapPin, Radio } from 'lucide-react'
import { PROFILE, type SculptureViewMode } from '../../data/portfolioData'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { SculptureFallback } from '../ui/WebGLErrorBoundary'

const HeroCanvas = lazy(() => import('../three/HeroCanvas'))

interface HeroSectionProps {
  onNavigate: (id: string) => void
}

const VIEW_MODES: Array<{ id: SculptureViewMode; label: string; icon: typeof Boxes }> = [
  { id: 'precision', label: 'Precision', icon: Compass },
  { id: 'exploded', label: 'Exploded', icon: Layers },
  { id: 'blueprint', label: 'Blueprint', icon: Boxes },
]

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const reducedMotion = useReducedMotion()
  const [scrollProgress, setScrollProgress] = useState(0)
  const [viewMode, setViewMode] = useState<SculptureViewMode>('precision')
  const [pulseCount, setPulseCount] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const vh = window.innerHeight || 1
      const progress = Math.min(1, Math.max(0, window.scrollY / vh))
      setScrollProgress(progress)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#28363D] pt-28 pb-20 lg:pt-24 lg:pb-16"
    >
      {/* Subtle Architectural Grid & Soft Teal Depth */}
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-24 right-1/4 h-[460px] w-[460px] rounded-full bg-[#2F575D]/55 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-[#658B6F]/18 blur-[130px]" />

      {/* Interactive 3D Mechanical-Electronic Sculpture */}
      <div className="absolute inset-0 z-0 opacity-85 lg:opacity-100">
        <Suspense fallback={<SculptureFallback />}>
          <HeroCanvas
            mode={viewMode}
            scrollProgress={scrollProgress}
            reducedMotion={reducedMotion}
            onPulse={() => setPulseCount((c) => c + 1)}
          />
        </Suspense>
      </div>

      {/* Editorial Contrast Scrims for Legibility */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#28363D]/95 via-[#28363D]/72 to-[#28363D]/20 lg:via-[#28363D]/55 lg:to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-36 bg-gradient-to-t from-[#28363D] via-[#28363D]/60 to-transparent" />

      {/* Foreground Editorial Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 sm:px-10">
        <div className="max-w-2xl">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="pill-dark mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full px-4 py-2"
          >
            <span className="h-2 w-2 rounded-full bg-[#658B6F]" />
            <MapPin className="h-3.5 w-3.5 text-[#99AEAD]" />
            <span className="font-mono text-[11px] tracking-[0.2em] text-[#DEE1DD] uppercase">
              {PROFILE.location}
            </span>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-2 font-mono text-xs tracking-[0.28em] text-[#99AEAD] uppercase">
              Electronics &amp; Communication Engineering
            </p>
            <h1 className="font-display text-5xl leading-[0.98] font-bold tracking-tight text-[#DEE1DD] sm:text-7xl lg:text-[5.25rem]">
              {PROFILE.name}
            </h1>
            <p className="font-display mt-3 text-xl font-medium tracking-tight text-[#C4CDC1] sm:text-2xl">
              {PROFILE.tagline}
            </p>
          </motion.div>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#C4CDC1] sm:text-lg"
          >
            {PROFILE.introduction}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="group inline-flex items-center gap-3 rounded-2xl bg-[#2F575D] px-7 py-4 text-sm font-semibold text-[#DEE1DD] ring-1 ring-[#99AEAD]/35 shadow-lg shadow-[#162024]/40 transition-all duration-200 hover:bg-[#658B6F] hover:ring-[#DEE1DD]/40"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="pill-dark inline-flex items-center gap-2.5 rounded-2xl px-7 py-4 text-sm font-medium text-[#DEE1DD] transition-all duration-200 hover:border-[#658B6F]/60 hover:bg-[#2F575D]/50"
            >
              <span>Contact Me</span>
            </button>
          </motion.div>

          {/* Interactive 3D Sculpture Controls */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-10 flex flex-col gap-4 border-t border-[#99AEAD]/20 pt-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="3D sculpture view mode">
              {VIEW_MODES.map((item) => {
                const Icon = item.icon
                const active = viewMode === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setViewMode(item.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-[11px] tracking-wider uppercase transition ${
                      active
                        ? 'bg-[#2F575D] text-[#DEE1DD] ring-1 ring-[#658B6F]/70'
                        : 'border border-[#99AEAD]/20 bg-[#28363D]/60 text-[#99AEAD] hover:border-[#99AEAD]/45 hover:text-[#DEE1DD]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-2 font-mono text-[11px] text-[#99AEAD]">
              <Radio className="h-3.5 w-3.5 text-[#658B6F]" />
              <span>
                Drag to orbit · Click core to pulse
                {pulseCount > 0 ? ` (${pulseCount})` : ''}
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        aria-label="Scroll to About section"
        onClick={() => onNavigate('about')}
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[#99AEAD] transition hover:text-[#DEE1DD] sm:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.28em] uppercase">Scroll</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#99AEAD]/30 bg-[#28363D]/70">
          <ArrowDown className="h-3.5 w-3.5" />
        </span>
      </button>
    </section>
  )
}
