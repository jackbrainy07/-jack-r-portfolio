import { motion } from 'framer-motion'
import { Activity, Car, Cpu, Globe2, GraduationCap, Wand2 } from 'lucide-react'
import {
  EDUCATION_TIMELINE,
  INTERESTS,
  LANGUAGES,
  PROFILE,
  type InterestItem,
} from '../../data/portfolioData'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const INTEREST_ICON_MAP: Record<InterestItem['iconName'], typeof Cpu> = {
  Cpu,
  Car,
  Wand2,
  Activity,
}

export function EducationSection() {
  const reducedMotion = useReducedMotion()

  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[#C4CDC1] py-24 text-[#28363D] sm:py-32"
    >
      <div className="pointer-events-none absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#28363D]/25 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
        {/* Top Academic Banner */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col justify-between gap-6 border-b border-[#28363D]/15 pb-10 lg:flex-row lg:items-end"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#28363D]/15 bg-[#DEE1DD]/80 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.22em] text-[#2F575D] uppercase">
              <GraduationCap className="h-3.5 w-3.5 text-[#658B6F]" />
              <span>04 // Education &amp; Profile</span>
            </div>
            <h2 className="font-display mt-4 text-3xl leading-tight font-bold tracking-tight text-[#28363D] sm:text-5xl">
              Academic Journey &amp; <span className="text-[#2F575D]">Personal Pursuits.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-2xl border border-[#28363D]/15 bg-[#DEE1DD] px-5 py-3">
              <div className="font-mono text-[10px] tracking-[0.2em] text-[#2F575D] uppercase">
                Current Term
              </div>
              <div className="font-display text-lg font-bold text-[#28363D]">
                {PROFILE.semester}
              </div>
            </div>
            <div className="rounded-2xl bg-[#2F575D] px-5 py-3 text-[#DEE1DD]">
              <div className="font-mono text-[10px] tracking-[0.2em] text-[#C4CDC1] uppercase">
                CGPA
              </div>
              <div className="font-display text-lg font-bold">{PROFILE.cgpa}</div>
            </div>
          </div>
        </motion.div>

        {/* Main Grid: Education Timeline + Interests & Languages */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Education Timeline */}
          <div className="lg:col-span-7">
            <div className="mb-6 rounded-3xl border border-[#28363D]/12 bg-[#DEE1DD]/90 p-6 sm:p-7">
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#2F575D] uppercase">
                University
              </div>
              <h3 className="font-display mt-1 text-xl font-bold text-[#28363D] sm:text-2xl">
                {PROFILE.institution}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#2F575D]">{PROFILE.degree}</p>
            </div>

            <ol className="relative space-y-5 border-l-2 border-[#2F575D]/30 pl-6 sm:pl-8">
              {EDUCATION_TIMELINE.map((step, idx) => (
                <motion.li
                  key={step.stage}
                  initial={reducedMotion ? false : { opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`relative rounded-3xl border p-6 transition ${
                    step.active
                      ? 'border-[#2F575D]/40 bg-[#28363D] text-[#DEE1DD] shadow-lg shadow-[#28363D]/15'
                      : 'border-[#28363D]/12 bg-[#DEE1DD]/85 text-[#28363D]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-7 -left-[33px] flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[41px] ${
                      step.active
                        ? 'border-[#DEE1DD] bg-[#658B6F]'
                        : 'border-[#2F575D] bg-[#DEE1DD]'
                    }`}
                  />
                  <div
                    className={`font-mono text-[10px] tracking-[0.22em] uppercase ${
                      step.active ? 'text-[#99AEAD]' : 'text-[#2F575D]'
                    }`}
                  >
                    {step.stage}
                  </div>
                  <h4 className="font-display mt-1.5 text-lg font-bold">{step.title}</h4>
                  <div
                    className={`mt-0.5 text-xs font-medium ${
                      step.active ? 'text-[#C4CDC1]' : 'text-[#2F575D]'
                    }`}
                  >
                    {step.subtitle}
                  </div>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      step.active ? 'text-[#C4CDC1]' : 'text-[#28363D]/80'
                    }`}
                  >
                    {step.description}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* Interests & Languages */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            {/* Interests */}
            <div>
              <div className="mb-4 font-mono text-[11px] tracking-[0.22em] text-[#2F575D] uppercase">
                Areas of Interest
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {INTERESTS.map((interest) => {
                  const Icon = INTEREST_ICON_MAP[interest.iconName]
                  return (
                    <div
                      key={interest.id}
                      className="flex items-start gap-4 rounded-2xl border border-[#28363D]/12 bg-[#DEE1DD]/90 p-4 transition-colors hover:border-[#2F575D]/35"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2F575D] text-[#DEE1DD]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-semibold text-[#28363D]">
                          {interest.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#28363D]/80">
                          {interest.description}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Languages */}
            <div className="rounded-3xl border border-[#28363D]/15 bg-[#28363D] p-6 text-[#DEE1DD]">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-[#99AEAD] uppercase">
                <Globe2 className="h-3.5 w-3.5 text-[#658B6F]" />
                <span>Languages</span>
              </div>

              <div className="mt-5 space-y-4">
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.name}
                    className="rounded-2xl border border-[#99AEAD]/20 bg-[#2F575D]/35 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-base font-semibold text-[#DEE1DD]">
                        {lang.name}
                      </span>
                      <span className="rounded-full bg-[#658B6F]/25 px-3 py-0.5 font-mono text-[11px] text-[#DEE1DD] ring-1 ring-[#658B6F]/50">
                        {lang.proficiency}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#C4CDC1]">{lang.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
