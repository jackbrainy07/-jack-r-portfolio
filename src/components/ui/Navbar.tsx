import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { PROFILE } from '../../data/portfolioData'

interface NavbarProps {
  onNavigate: (id: string) => void
}

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('hero')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = ['hero', ...NAV_LINKS.map((l) => l.id)]
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0.05 },
    )

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleLinkClick = (id: string) => {
    setMobileOpen(false)
    onNavigate(id)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-8 sm:pt-5">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6 ${
          scrolled
            ? 'bg-[#28363D]/92 shadow-xl shadow-[#182125]/35 ring-1 ring-[#99AEAD]/25 backdrop-blur-lg'
            : 'border border-[#99AEAD]/20 bg-[#28363D]/70 backdrop-blur-md'
        }`}
      >
        {/* Monogram & Brand */}
        <button
          type="button"
          onClick={() => handleLinkClick('hero')}
          className="group flex items-center gap-3 rounded-xl text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#99AEAD]/35 bg-[#2F575D] font-display text-xs font-bold tracking-wider text-[#DEE1DD] transition-transform duration-300 group-hover:scale-105">
            JR
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold tracking-[0.16em] text-[#DEE1DD] sm:text-base">
              {PROFILE.name}
            </span>
            <span className="hidden font-mono text-[10px] tracking-[0.2em] text-[#99AEAD] sm:block">
              B.E. ECE · TIRUNELVELI
            </span>
          </div>
        </button>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-[#DEE1DD]' : 'text-[#C4CDC1] hover:text-[#DEE1DD]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl border border-[#99AEAD]/30 bg-[#2F575D]/80"
                  />
                )}
                {link.label}
              </button>
            )
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-[#99AEAD]/25 bg-[#2F575D]/40 px-3 py-1.5 font-mono text-[11px] text-[#C4CDC1] xl:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#658B6F]" />
            <span>{PROFILE.semester.toUpperCase()} · B.E. ECE</span>
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="group hidden items-center gap-2 rounded-xl bg-[#2F575D] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#DEE1DD] ring-1 ring-[#99AEAD]/30 transition-all duration-200 hover:bg-[#658B6F] hover:text-[#DEE1DD] sm:inline-flex"
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#99AEAD]/25 bg-[#2F575D]/50 text-[#DEE1DD] transition hover:bg-[#2F575D] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-3 max-w-7xl rounded-2xl border border-[#99AEAD]/25 bg-[#28363D]/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                    activeId === link.id
                      ? 'bg-[#2F575D] text-[#DEE1DD]'
                      : 'text-[#C4CDC1] hover:bg-[#2F575D]/45 hover:text-[#DEE1DD]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-60" />
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#2F575D] px-4 py-3 text-sm font-semibold text-[#DEE1DD] ring-1 ring-[#658B6F]/50"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
