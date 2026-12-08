import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { PROFILE } from '../../data/portfolioData'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const INQUIRY_TRACKS = [
  'Internship Opportunity',
  'ECE / C++ Collaboration',
  'Creative Design Inquiry',
  'General Message',
]

type SubmitMode = 'endpoint' | 'mailto' | null

export function ContactSection() {
  const reducedMotion = useReducedMotion()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [organization, setOrganization] = useState('')
  const [track, setTrack] = useState(INQUIRY_TRACKS[0])
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitMode, setSubmitMode] = useState<SubmitMode>(null)
  const [preparedMailto, setPreparedMailto] = useState('')
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'draft' | null>(null)

  const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined

  const copyText = async (text: string, field: 'email' | 'phone' | 'draft') => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedField(field)
      window.setTimeout(() => setCopiedField(null), 2200)
    } catch {
      setCopiedField(null)
    }
  }

  const buildMailtoUrl = () => {
    const subject = `[Portfolio · ${track}] From ${name.trim()}${
      organization.trim() ? ` (${organization.trim()})` : ''
    }`
    const body = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      organization.trim() ? `Organization: ${organization.trim()}` : null,
      `Topic: ${track}`,
      '',
      message.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join('\n')

    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      body,
    )}`
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')

    if (!name.trim()) {
      setError('Please enter your name.')
      return
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    if (message.trim().length < 10) {
      setError('Please enter a message of at least 10 characters.')
      return
    }

    if (contactEndpoint) {
      setSubmitting(true)
      try {
        const res = await fetch(contactEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            organization: organization.trim(),
            track,
            message: message.trim(),
          }),
        })
        if (!res.ok) {
          throw new Error('Submission failed')
        }
        setSubmitMode('endpoint')
      } catch {
        const mailtoUrl = buildMailtoUrl()
        setPreparedMailto(mailtoUrl)
        setSubmitMode('mailto')
        window.location.href = mailtoUrl
      } finally {
        setSubmitting(false)
      }
      return
    }

    const mailtoUrl = buildMailtoUrl()
    setPreparedMailto(mailtoUrl)
    setSubmitMode('mailto')
    window.location.href = mailtoUrl
  }

  const handleReset = () => {
    setName('')
    setEmail('')
    setOrganization('')
    setMessage('')
    setError('')
    setSubmitMode(null)
    setPreparedMailto('')
  }

  const formattedDraftText = `To: ${PROFILE.email}\nTopic: ${track}\nFrom: ${name.trim()} (${email.trim()})${
    organization.trim() ? `\nOrganization: ${organization.trim()}` : ''
  }\n\n${message.trim()}`

  return (
    <section
      id="contact"
      className="gradient-teal-subtle relative overflow-hidden py-24 text-[#DEE1DD] sm:py-32"
    >
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#99AEAD]/40 to-transparent" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-14">
        {/* Left Info Column */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col justify-between lg:col-span-5"
        >
          <div>
            <div className="pill-dark mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-[0.22em] text-[#99AEAD] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#658B6F]" />
              <span>05 // Contact</span>
            </div>

            <h2 className="font-display text-3xl leading-tight font-bold tracking-tight text-[#DEE1DD] sm:text-5xl">
              Let&apos;s Connect &amp;{' '}
              <span className="text-gradient-teal">Build Together.</span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#C4CDC1]">
              Open to internship opportunities, academic or embedded systems collaborations, and
              creative digital projects. Reach out directly or prepare an email draft using the
              form.
            </p>

            {/* Direct Contact Cards */}
            <div className="mt-8 space-y-4">
              <div className="surface-dark-glass flex items-center justify-between gap-3 rounded-2xl p-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-4 text-left hover:opacity-90"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#99AEAD]/30 bg-[#2F575D] text-[#DEE1DD]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] tracking-[0.18em] text-[#99AEAD] uppercase">
                      Email
                    </div>
                    <div className="truncate text-sm font-medium text-[#DEE1DD]">
                      {PROFILE.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  aria-label="Copy email address"
                  onClick={() => copyText(PROFILE.email, 'email')}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#99AEAD]/25 bg-[#28363D]/80 text-[#C4CDC1] transition hover:border-[#658B6F] hover:text-[#DEE1DD]"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-[#658B6F]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="surface-dark-glass flex items-center justify-between gap-3 rounded-2xl p-4">
                <a
                  href={PROFILE.phoneHref}
                  className="flex min-w-0 items-center gap-4 text-left hover:opacity-90"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#99AEAD]/30 bg-[#2F575D] text-[#DEE1DD]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] tracking-[0.18em] text-[#99AEAD] uppercase">
                      Phone
                    </div>
                    <div className="text-sm font-medium text-[#DEE1DD]">{PROFILE.phone}</div>
                  </div>
                </a>
                <button
                  type="button"
                  aria-label="Copy phone number"
                  onClick={() => copyText(PROFILE.phone, 'phone')}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#99AEAD]/25 bg-[#28363D]/80 text-[#C4CDC1] transition hover:border-[#658B6F] hover:text-[#DEE1DD]"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-[#658B6F]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="surface-dark-glass flex items-center gap-4 rounded-2xl p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#99AEAD]/30 bg-[#2F575D] text-[#DEE1DD]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-[0.18em] text-[#99AEAD] uppercase">
                    Location
                  </div>
                  <div className="text-sm font-medium text-[#DEE1DD]">{PROFILE.location}</div>
                </div>
              </div>
            </div>

            <div aria-live="polite" className="mt-3 min-h-[1.25rem] font-mono text-xs text-[#C4CDC1]">
              {copiedField === 'email' && 'Email address copied to clipboard.'}
              {copiedField === 'phone' && 'Phone number copied to clipboard.'}
              {copiedField === 'draft' && 'Formatted message copied to clipboard.'}
            </div>
          </div>
        </motion.div>

        {/* Right Interactive Form Column */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="surface-dark-glass rounded-3xl p-6 sm:p-10 lg:col-span-7"
        >
          {submitMode ? (
            <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#658B6F]/55 bg-[#658B6F]/20 text-[#DEE1DD]">
                <CheckCircle2 className="h-7 w-7 text-[#658B6F]" />
              </div>

              <h3 className="font-display mt-5 text-2xl font-bold text-[#DEE1DD]">
                {submitMode === 'endpoint'
                  ? 'Message Delivered'
                  : 'Email Draft Prepared'}
              </h3>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C4CDC1]">
                {submitMode === 'endpoint' ? (
                  <>
                    Thank you, <span className="font-semibold text-[#DEE1DD]">{name}</span>. Your
                    message regarding <span className="text-[#DEE1DD]">{track}</span> was
                    submitted via the configured contact service.
                  </>
                ) : (
                  <>
                    This static portfolio opens your default mail client with a pre-filled draft to{' '}
                    <span className="font-semibold text-[#DEE1DD]">{PROFILE.email}</span>. If your
                    mail app did not open automatically, use the actions below.
                  </>
                )}
              </p>

              {submitMode === 'mailto' && (
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={preparedMailto}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2F575D] px-5 py-3 text-xs font-semibold text-[#DEE1DD] ring-1 ring-[#99AEAD]/35 transition hover:bg-[#658B6F]"
                  >
                    <span>Open Email App</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(formattedDraftText, 'draft')}
                    className="pill-dark inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-medium text-[#DEE1DD] transition hover:border-[#658B6F]"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Message Draft</span>
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={handleReset}
                className="mt-7 font-mono text-xs tracking-wider text-[#99AEAD] underline underline-offset-4 transition hover:text-[#DEE1DD]"
              >
                Compose Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <span className="mb-3 block font-mono text-[11px] tracking-[0.2em] text-[#99AEAD] uppercase">
                  Topic
                </span>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Select inquiry topic">
                  {INQUIRY_TRACKS.map((item) => {
                    const active = track === item
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setTrack(item)}
                        className={`rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                          active
                            ? 'bg-[#2F575D] text-[#DEE1DD] ring-1 ring-[#658B6F]'
                            : 'border border-[#99AEAD]/20 bg-[#28363D]/60 text-[#C4CDC1] hover:border-[#99AEAD]/45 hover:text-[#DEE1DD]'
                        }`}
                      >
                        {item}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] tracking-widest text-[#99AEAD] uppercase"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter or collaborator name"
                    className="w-full rounded-2xl border border-[#99AEAD]/25 bg-[#28363D]/80 px-4 py-3.5 text-sm text-[#DEE1DD] placeholder-[#99AEAD]/60 transition focus:border-[#658B6F] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] tracking-widest text-[#99AEAD] uppercase"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-[#99AEAD]/25 bg-[#28363D]/80 px-4 py-3.5 text-sm text-[#DEE1DD] placeholder-[#99AEAD]/60 transition focus:border-[#658B6F] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-org"
                  className="mb-2 block font-mono text-[11px] tracking-widest text-[#99AEAD] uppercase"
                >
                  Organization / Institution (Optional)
                </label>
                <input
                  id="contact-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Company, team, or university"
                  className="w-full rounded-2xl border border-[#99AEAD]/25 bg-[#28363D]/80 px-4 py-3.5 text-sm text-[#DEE1DD] placeholder-[#99AEAD]/60 transition focus:border-[#658B6F] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] tracking-widest text-[#99AEAD] uppercase"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the internship role, project idea, or conversation..."
                  className="w-full resize-none rounded-2xl border border-[#99AEAD]/25 bg-[#28363D]/80 px-4 py-3.5 text-sm text-[#DEE1DD] placeholder-[#99AEAD]/60 transition focus:border-[#658B6F] focus:outline-none"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#C4CDC1]/40 bg-[#28363D] px-4 py-3 text-xs text-[#DEE1DD]"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-[#2F575D] px-7 py-4 text-sm font-semibold text-[#DEE1DD] ring-1 ring-[#99AEAD]/35 transition hover:bg-[#658B6F] disabled:opacity-70"
              >
                <span>
                  {submitting
                    ? 'Sending Message...'
                    : contactEndpoint
                      ? 'Send Message'
                      : 'Prepare Email Draft'}
                </span>
                <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              {!contactEndpoint && (
                <p className="text-center font-mono text-[11px] text-[#99AEAD]">
                  Opens a pre-filled draft to {PROFILE.email} in your mail client.
                </p>
              )}
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
