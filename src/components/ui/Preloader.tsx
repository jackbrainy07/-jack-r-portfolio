import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface PreloaderProps {
  onComplete: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const reducedMotion = useReducedMotion()
  const [progress, setProgress] = useState(reducedMotion ? 100 : 0)
  const [visible, setVisible] = useState(!reducedMotion)

  useEffect(() => {
    if (reducedMotion) {
      onComplete()
      return
    }

    let raf = 0
    let timeoutId = 0
    const start = performance.now()
    const duration = 680

    const tick = (now: number) => {
      const elapsed = now - start
      const pct = Math.min(100, Math.round((elapsed / duration) * 100))
      setProgress(pct)
      if (elapsed < duration) {
        raf = requestAnimationFrame(tick)
      } else {
        timeoutId = window.setTimeout(() => {
          setVisible(false)
          onComplete()
        }, 120)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(timeoutId)
    }
  }, [onComplete, reducedMotion])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="jack-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#28363D] px-6"
          aria-hidden="true"
        >
          <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#2F575D]/40 blur-[100px]" />
          <div className="relative flex w-full max-w-xs flex-col items-center gap-5">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#658B6F]" />
              <span className="font-mono text-[11px] tracking-[0.28em] text-[#99AEAD] uppercase">
                Portfolio // B.E. ECE
              </span>
            </div>

            <div className="font-display text-3xl font-bold tracking-[0.14em] text-[#DEE1DD]">
              JACK R
            </div>

            <div className="h-1 w-full overflow-hidden rounded-full bg-[#2F575D]/60">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#658B6F] via-[#6D9197] to-[#DEE1DD] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex w-full items-center justify-between font-mono text-[10px] tracking-[0.22em] text-[#C4CDC1]">
              <span>INITIALIZING STAGE</span>
              <span>{String(progress).padStart(3, '0')}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
