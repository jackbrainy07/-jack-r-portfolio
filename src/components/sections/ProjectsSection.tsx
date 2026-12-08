import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Maximize2,
  Palette,
  X,
} from 'lucide-react'
import {
  PROJECT_SHOWCASES,
  type ProjectCategory,
  type ProjectShowcase,
} from '../../data/portfolioData'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { TiltCard } from '../ui/TiltCard'

const CATEGORIES: Array<'All' | ProjectCategory> = ['All', 'Academic C++', 'Creative Design']

function ProjectVisualPreview({ visualType }: { visualType: ProjectShowcase['visualType'] }) {
  if (visualType === 'cpp-console') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-[#28363D] p-5 font-mono text-xs text-[#C4CDC1]">
        <div className="flex items-center justify-between border-b border-[#99AEAD]/20 pb-3">
          <span className="text-[10px] tracking-[0.2em] text-[#99AEAD] uppercase">
            main.cpp · Structured Logic
          </span>
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#658B6F]" />
            <span className="h-2 w-2 rounded-full bg-[#6D9197]" />
            <span className="h-2 w-2 rounded-full bg-[#99AEAD]/60" />
          </div>
        </div>
        <div className="my-auto space-y-1.5 text-[11px] leading-relaxed">
          <div className="text-[#99AEAD]">struct Entry {'{'} int id; std::string label; {'}'};</div>
          <div className="text-[#DEE1DD]">void dispatchCommand(int choice) {'{'}</div>
          <div className="pl-4 text-[#C4CDC1]">if (!validateInput(choice)) return;</div>
          <div className="pl-4 text-[#658B6F]">// Modular record routing</div>
          <div className="text-[#DEE1DD]">{'}'}</div>
        </div>
        <div className="flex items-center justify-between border-t border-[#99AEAD]/15 pt-2.5 text-[10px] text-[#99AEAD]">
          <span>C++ ACADEMIC MODULE</span>
          <span>STD::IOSTREAM</span>
        </div>
      </div>
    )
  }

  if (visualType === 'cpp-signal') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-[#28363D] p-5">
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#99AEAD] uppercase">
          <span>Discrete Waveform Utility</span>
          <span>C++ Math</span>
        </div>
        <svg viewBox="0 0 320 110" className="my-auto h-28 w-full" fill="none" aria-hidden="true">
          <line x1="12" y1="55" x2="308" y2="55" stroke="#99AEAD" strokeOpacity="0.25" strokeDasharray="4 4" />
          <path
            d="M16 55 C 44 16, 68 16, 96 55 C 124 94, 148 94, 176 55 C 204 16, 228 16, 256 55 C 276 82, 294 74, 304 55"
            stroke="#99AEAD"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M16 55 L48 30 L80 34 L112 72 L144 82 L176 55 L208 28 L240 36 L272 68 L304 55"
            stroke="#658B6F"
            strokeWidth="1.8"
            strokeDasharray="3 3"
          />
          {[48, 80, 112, 144, 176, 208, 240, 272].map((x, idx) => (
            <circle key={x} cx={x} cy={idx % 2 === 0 ? 32 : 70} r="3.2" fill="#DEE1DD" />
          ))}
        </svg>
        <div className="flex items-center justify-between font-mono text-[10px] text-[#C4CDC1]">
          <span>ITERATIVE COMPUTATION</span>
          <span>EDGE-CASE VERIFIED</span>
        </div>
      </div>
    )
  }

  if (visualType === 'design-editorial') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#2F575D] via-[#28363D] to-[#2F575D] p-6">
        <div className="grid w-full max-w-[270px] grid-cols-12 gap-2.5 rounded-2xl border border-[#C4CDC1]/25 bg-[#28363D]/80 p-4">
          <div className="col-span-5 flex flex-col justify-between rounded-xl bg-[#658B6F]/30 p-3">
            <span className="h-5 w-5 rounded-full border border-[#DEE1DD]/50 bg-[#DEE1DD]/20" />
            <div className="space-y-1.5">
              <div className="h-1.5 w-10 rounded-full bg-[#DEE1DD]/80" />
              <div className="h-1.5 w-7 rounded-full bg-[#C4CDC1]/50" />
            </div>
          </div>
          <div className="col-span-7 flex flex-col gap-2">
            <div className="h-16 rounded-xl bg-gradient-to-tr from-[#6D9197]/40 to-[#C4CDC1]/30 p-2.5">
              <div className="h-full w-full rounded-lg border border-[#DEE1DD]/30" />
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[#2F575D]/60 px-2.5 py-2">
              <span className="font-mono text-[9px] tracking-widest text-[#DEE1DD]">TONE STUDY</span>
              <span className="h-2 w-2 rounded-full bg-[#658B6F]" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#28363D] via-[#2F575D]/90 to-[#28363D] p-6">
      <svg viewBox="0 0 320 150" className="h-32 w-full max-w-[290px]" fill="none" aria-hidden="true">
        <circle cx="95" cy="75" r="46" stroke="#99AEAD" strokeOpacity="0.45" strokeWidth="1.5" />
        <circle cx="95" cy="75" r="34" stroke="#658B6F" strokeWidth="2.5" strokeDasharray="110 40" />
        <circle cx="95" cy="75" r="10" fill="#DEE1DD" fillOpacity="0.85" />
        <path
          d="M158 54 H284 M158 75 H260 M158 96 H232"
          stroke="#C4CDC1"
          strokeOpacity="0.65"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect
          x="158"
          y="108"
          width="96"
          height="14"
          rx="7"
          fill="#2F575D"
          stroke="#99AEAD"
          strokeOpacity="0.45"
        />
      </svg>
    </div>
  )
}

export function ProjectsSection() {
  const reducedMotion = useReducedMotion()
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const filtered =
    filter === 'All'
      ? PROJECT_SHOWCASES
      : PROJECT_SHOWCASES.filter((item) => item.category === filter)

  const activeItem = selectedIndex !== null ? filtered[selectedIndex] ?? null : null

  useEffect(() => {
    if (selectedIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length))
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length,
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedIndex, filtered.length])

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#DEE1DD] py-24 text-[#28363D] sm:py-32"
    >
      <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#2F575D]/35 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
        {/* Header + Filter Bar */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="pill-light mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-[0.22em] text-[#2F575D] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#658B6F]" />
              <span>03 // Project Showcases</span>
            </div>
            <h2 className="font-display text-3xl leading-tight font-bold tracking-tight text-[#28363D] sm:text-5xl">
              Academic C++ &amp;{' '}
              <span className="text-gradient-charcoal">Creative Design Work.</span>
            </h2>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter project showcases"
            className="pill-light inline-flex self-start rounded-2xl p-1.5 md:self-auto"
          >
            {CATEGORIES.map((cat) => {
              const active = filter === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(cat)
                    setSelectedIndex(null)
                  }}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                    active ? 'text-[#DEE1DD]' : 'text-[#28363D]/75 hover:text-[#28363D]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-[#2F575D]"
                    />
                  )}
                  {cat}
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => {
              const isCpp = item.category === 'Academic C++'
              return (
                <motion.div
                  key={item.id}
                  layout={!reducedMotion}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                >
                  <TiltCard
                    intensity={4}
                    glowColor="rgba(47, 87, 93, 0.14)"
                    className="surface-light-card group h-full overflow-hidden rounded-3xl"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className="flex h-full w-full flex-col text-left"
                    >
                      {/* Visual Preview Area */}
                      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#28363D]/10">
                        <ProjectVisualPreview visualType={item.visualType} />

                        <div className="absolute top-4 right-4 left-4 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#99AEAD]/35 bg-[#28363D]/85 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#DEE1DD] uppercase backdrop-blur-md">
                            {isCpp ? (
                              <Code2 className="h-3 w-3 text-[#658B6F]" />
                            ) : (
                              <Palette className="h-3 w-3 text-[#99AEAD]" />
                            )}
                            <span>{item.badge}</span>
                          </span>

                          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#99AEAD]/30 bg-[#28363D]/80 text-[#DEE1DD] opacity-80 transition group-hover:opacity-100">
                            <Maximize2 className="h-4 w-4" />
                          </span>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                        <div>
                          <div className="font-mono text-[11px] tracking-[0.16em] text-[#2F575D] uppercase">
                            {item.context}
                          </div>
                          <h3 className="font-display mt-2 text-xl font-bold text-[#28363D] sm:text-2xl">
                            {item.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#28363D]/80">
                            {item.summary}
                          </p>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#28363D]/10 pt-4">
                          <div className="flex flex-wrap gap-1.5">
                            {item.focusTags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-lg border border-[#28363D]/12 bg-[#C4CDC1]/55 px-2.5 py-1 font-mono text-[10px] text-[#28363D]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#2F575D] group-hover:text-[#28363D]">
                            <span>Inspect</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </div>
                    </button>
                  </TiltCard>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Accessible Project Inspection Modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#28363D]/85 p-4 backdrop-blur-lg sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#99AEAD]/30 bg-[#DEE1DD] text-[#28363D] shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close project detail"
                onClick={() => setSelectedIndex(null)}
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#99AEAD]/35 bg-[#28363D] text-[#DEE1DD] transition hover:bg-[#2F575D]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/8] w-full overflow-hidden border-b border-[#28363D]/12">
                <ProjectVisualPreview visualType={activeItem.visualType} />

                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous showcase"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + filtered.length) % filtered.length,
                        )
                      }
                      className="absolute top-1/2 left-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#99AEAD]/35 bg-[#28363D]/85 text-[#DEE1DD] transition hover:bg-[#2F575D]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next showcase"
                      onClick={() => setSelectedIndex((selectedIndex + 1) % filtered.length)}
                      className="absolute top-1/2 right-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#99AEAD]/35 bg-[#28363D]/85 text-[#DEE1DD] transition hover:bg-[#2F575D]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#2F575D] px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-[#DEE1DD] uppercase">
                      {activeItem.badge}
                    </span>
                    <span className="font-mono text-xs text-[#2F575D]">{activeItem.context}</span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="font-display mt-3 text-2xl font-bold text-[#28363D] sm:text-3xl"
                  >
                    {activeItem.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#28363D]/85 sm:text-base">
                    {activeItem.overview}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.2em] text-[#2F575D] uppercase">
                    Key Focus &amp; Approach
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {activeItem.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2.5 text-sm text-[#28363D]/85"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#658B6F]" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeItem.codePreview && (
                  <div className="overflow-hidden rounded-2xl border border-[#28363D]/15 bg-[#28363D] p-4 font-mono text-xs text-[#DEE1DD]">
                    <div className="mb-2 text-[10px] tracking-[0.2em] text-[#99AEAD] uppercase">
                      Representative Structure Snippet
                    </div>
                    <pre className="overflow-x-auto leading-relaxed text-[#C4CDC1]">
                      <code>{activeItem.codePreview}</code>
                    </pre>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#28363D]/12 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {activeItem.focusTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[#28363D]/15 bg-[#C4CDC1]/60 px-2.5 py-1 font-mono text-[11px] text-[#28363D]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="font-mono text-[11px] text-[#2F575D]">
                    Walkthrough available on request
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
