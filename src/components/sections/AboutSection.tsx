import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Cpu, GraduationCap, MapPin, Sparkles } from 'lucide-react'
import { PROFILE } from '../../data/portfolioData'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { TiltCard } from '../ui/TiltCard'

gsap.registerPlugin(ScrollTrigger)

const DOSSIER_ITEMS = [
  { label: 'Full Name', value: PROFILE.name },
  { label: 'Discipline', value: PROFILE.degree },
  { label: 'Institution', value: PROFILE.institution },
  { label: 'Academic Standing', value: `${PROFILE.semester} · CGPA ${PROFILE.cgpa}` },
  { label: 'Location', value: PROFILE.location },
  { label: 'Languages', value: 'English (Proficient) · Tamil (Native)' },
]

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#DEE1DD] py-24 text-[#28363D] sm:py-32"
    >
      <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#6D9197]/40 to-transparent" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16">
        {/* Left Split — Student Biography */}
        <div className="lg:col-span-7">
          <div className="about-reveal pill-light mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-[0.22em] text-[#2F575D] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#658B6F]" />
            <span>01 // About</span>
          </div>

          <h2 className="about-reveal font-display text-3xl leading-[1.08] font-bold tracking-tight text-[#28363D] sm:text-5xl">
            Bridging Electronics,{' '}
            <span className="text-gradient-charcoal">Code &amp; Visual Craft.</span>
          </h2>

          <p className="about-reveal mt-6 text-base leading-relaxed font-medium text-[#28363D] sm:text-lg">
            {PROFILE.introduction}
          </p>

          <p className="about-reveal mt-4 text-sm leading-relaxed text-[#28363D]/80 sm:text-base">
            Currently in Semester 6 of my B.E. in Electronics &amp; Communication Engineering at
            Karunya Institute of Technology and Sciences, I build my technical foundation through
            academic C++ programming and core ECE coursework while exploring how embedded systems,
            automotive innovation, and AI-assisted creative editing intersect with minimalist digital
            design.
          </p>

          {/* Three Credible Focus Pillars */}
          <div className="about-reveal mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#28363D]/12 bg-[#C4CDC1]/45 p-5">
              <Cpu className="h-5 w-5 text-[#2F575D]" />
              <h3 className="font-display mt-3 text-sm font-semibold text-[#28363D]">
                ECE &amp; Embedded
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#28363D]/75">
                Grounded in circuit thinking, signal concepts, and hardware-software curiosity.
              </p>
            </div>

            <div className="rounded-2xl border border-[#28363D]/12 bg-[#C4CDC1]/45 p-5">
              <GraduationCap className="h-5 w-5 text-[#2F575D]" />
              <h3 className="font-display mt-3 text-sm font-semibold text-[#28363D]">
                C++ Discipline
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#28363D]/75">
                Structured academic programming built around clean logic and modularity.
              </p>
            </div>

            <div className="rounded-2xl border border-[#28363D]/12 bg-[#C4CDC1]/45 p-5">
              <Sparkles className="h-5 w-5 text-[#658B6F]" />
              <h3 className="font-display mt-3 text-sm font-semibold text-[#28363D]">
                Creative Design
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#28363D]/75">
                Personal design &amp; AI creative editing studies shaped with architectural restraint.
              </p>
            </div>
          </div>
        </div>

        {/* Right Split — Factual Student Dossier */}
        <div className="about-reveal lg:col-span-5">
          <TiltCard
            intensity={4}
            glowColor="rgba(101, 139, 111, 0.14)"
            className="surface-light-card rounded-3xl p-7 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-[#28363D]/12 pb-5">
              <div>
                <div className="font-mono text-[11px] tracking-[0.22em] text-[#2F575D] uppercase">
                  Candidate Dossier
                </div>
                <div className="font-display mt-1 text-xl font-bold text-[#28363D]">
                  {PROFILE.name}
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2F575D] px-3 py-1 font-mono text-[10px] tracking-wider text-[#DEE1DD] uppercase">
                <MapPin className="h-3 w-3 text-[#C4CDC1]" />
                <span>Tirunelveli</span>
              </span>
            </div>

            <dl className="mt-6 space-y-4">
              {DOSSIER_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1 border-b border-[#28363D]/8 pb-3.5 last:border-b-0 last:pb-0"
                >
                  <dt className="font-mono text-[10px] tracking-[0.2em] text-[#2F575D] uppercase">
                    {item.label}
                  </dt>
                  <dd className="text-sm font-medium text-[#28363D]">{item.value}</dd>
                </div>
              ))}
            </dl>
          </TiltCard>
        </div>
      </div>
    </section>
  )
}
