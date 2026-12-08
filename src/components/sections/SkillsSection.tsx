import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronRight, Cpu, Layers, Sparkles, Terminal } from 'lucide-react'
import { SKILL_DOMAINS, type SkillDomain } from '../../data/portfolioData'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { TiltCard } from '../ui/TiltCard'

const ICON_MAP: Record<SkillDomain['iconName'], typeof Cpu> = {
  Terminal,
  Cpu,
  Layers,
  Sparkles,
}

export function SkillsSection() {
  const reducedMotion = useReducedMotion()
  const [selectedId, setSelectedId] = useState<string>(SKILL_DOMAINS[0].id)

  const activeSkill = SKILL_DOMAINS.find((s) => s.id === selectedId) ?? SKILL_DOMAINS[0]

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#28363D] py-24 text-[#DEE1DD] sm:py-32"
    >
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-45" />
      <div className="pointer-events-none absolute top-1/3 right-0 h-96 w-96 rounded-full bg-[#2F575D]/50 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
        {/* Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <div className="pill-dark mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-[0.22em] text-[#99AEAD] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#658B6F]" />
              <span>02 // Capabilities</span>
            </div>
            <h2 className="font-display text-3xl leading-tight font-bold tracking-tight text-[#DEE1DD] sm:text-5xl">
              Focused Skills &amp;{' '}
              <span className="text-gradient-teal">Learning Domains.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#C4CDC1] sm:text-base">
            Select any card below to inspect my core engineering and creative focus areas—honestly
            grounded in academic coursework and personal exploration.
          </p>
        </motion.div>

        {/* Interactive Skill Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_DOMAINS.map((skill, idx) => {
            const Icon = ICON_MAP[skill.iconName]
            const isSelected = skill.id === selectedId
            return (
              <motion.div
                key={skill.id}
                initial={reducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
              >
                <TiltCard
                  intensity={5}
                  glowColor="rgba(101, 139, 111, 0.2)"
                  className="h-full rounded-3xl"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(skill.id)}
                    aria-pressed={isSelected}
                    className={`flex h-full w-full flex-col justify-between rounded-3xl border p-7 text-left transition-all duration-300 ${
                      isSelected
                        ? 'surface-dark-glass border-[#658B6F]/70 shadow-xl shadow-[#162024]/45'
                        : 'border-[#99AEAD]/20 bg-[#2F575D]/20 hover:border-[#99AEAD]/45 hover:bg-[#2F575D]/35'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-mono text-[11px] tracking-[0.2em] text-[#99AEAD]">
                          {skill.code}
                        </span>
                        <span
                          className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition-colors ${
                            isSelected
                              ? 'border-[#658B6F]/60 bg-[#658B6F]/20 text-[#DEE1DD]'
                              : 'border-[#99AEAD]/25 bg-[#28363D]/70 text-[#C4CDC1]'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                      </div>

                      <h3 className="font-display mt-5 text-xl font-semibold text-[#DEE1DD] sm:text-2xl">
                        {skill.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#C4CDC1]">
                        {skill.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#99AEAD]/15 pt-4">
                      <span className="font-mono text-[11px] tracking-wider text-[#99AEAD] uppercase">
                        {skill.category}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-mono text-xs ${
                          isSelected ? 'text-[#C4CDC1]' : 'text-[#99AEAD]'
                        }`}
                      >
                        <span>{isSelected ? 'Inspecting' : 'Inspect'}</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                </TiltCard>
              </motion.div>
            )
          })}
        </div>

        {/* Active Skill Focus Inspector Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSkill.id}
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            aria-live="polite"
            className="surface-dark-glass mt-8 rounded-3xl p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#658B6F]/45 bg-[#658B6F]/15 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#DEE1DD] uppercase">
                  <span>Active Domain Detail</span>
                </div>
                <h3 className="font-display mt-3 text-2xl font-bold text-[#DEE1DD]">
                  {activeSkill.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C4CDC1]">
                  {activeSkill.contextNote}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
                {activeSkill.focusAreas.map((area) => (
                  <div
                    key={area}
                    className="flex items-start gap-3 rounded-2xl border border-[#99AEAD]/18 bg-[#28363D]/70 px-4 py-3.5"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#658B6F]" />
                    <span className="text-sm text-[#DEE1DD]">{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
