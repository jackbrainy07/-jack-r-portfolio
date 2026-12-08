import { ArrowUp, Mail, Phone } from 'lucide-react'
import { PROFILE } from '../../data/portfolioData'

interface FooterProps {
  onNavigate: (id: string) => void
}

const FOOTER_LINKS = [
  { id: 'hero', label: 'Top' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-[#99AEAD]/20 bg-[#28363D] pt-16 pb-10 text-[#DEE1DD]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-10 pb-14 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#99AEAD]/35 bg-[#2F575D] font-display text-xs font-bold tracking-wider text-[#DEE1DD]">
                JR
              </span>
              <div>
                <div className="font-display text-lg font-bold tracking-[0.14em] text-[#DEE1DD]">
                  {PROFILE.name}
                </div>
                <div className="font-mono text-[10px] tracking-[0.2em] text-[#99AEAD] uppercase">
                  {PROFILE.tagline}
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#C4CDC1]">
              {PROFILE.degree} · {PROFILE.institution}. Based in {PROFILE.location}.
            </p>
          </div>

          {/* Section Navigation */}
          <div className="md:col-span-3">
            <div className="font-mono text-[11px] tracking-[0.22em] text-[#99AEAD] uppercase">
              Sections
            </div>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-[#C4CDC1] transition-colors duration-200 hover:text-[#DEE1DD]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Channels & Back to Top */}
          <div className="flex flex-col justify-between md:col-span-4">
            <div>
              <div className="font-mono text-[11px] tracking-[0.22em] text-[#99AEAD] uppercase">
                Direct Contact
              </div>
              <div className="mt-4 flex flex-col gap-3 text-sm">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex w-fit items-center gap-2 text-[#C4CDC1] transition-colors hover:text-[#DEE1DD]"
                >
                  <Mail className="h-4 w-4 text-[#658B6F]" />
                  <span>{PROFILE.email}</span>
                </a>
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex w-fit items-center gap-2 text-[#C4CDC1] transition-colors hover:text-[#DEE1DD]"
                >
                  <Phone className="h-4 w-4 text-[#658B6F]" />
                  <span>{PROFILE.phone}</span>
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('hero')}
              className="pill-dark mt-8 inline-flex w-fit items-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs text-[#DEE1DD] transition hover:border-[#658B6F] hover:bg-[#2F575D]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Subtle Architectural Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden border-t border-[#99AEAD]/15 pt-6 text-center"
        >
          <div className="font-display text-[clamp(3.2rem,14vw,10rem)] leading-none font-bold tracking-[0.08em] text-[#DEE1DD]/[0.05]">
            {PROFILE.name}
          </div>
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-[#99AEAD]/15 pt-6 font-mono text-[11px] text-[#99AEAD] sm:flex-row">
          <span>
            {PROFILE.name} · {PROFILE.location}
          </span>
          <span>Engineering Ideas. Designing Possibilities.</span>
        </div>
      </div>
    </footer>
  )
}
