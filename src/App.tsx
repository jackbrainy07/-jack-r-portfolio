import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionConfig } from 'framer-motion'
import { useReducedMotion } from './hooks/useReducedMotion'
import { Preloader } from './components/ui/Preloader'
import { Navbar } from './components/ui/Navbar'
import { HeroSection } from './components/sections/HeroSection'
import { AboutSection } from './components/sections/AboutSection'
import { SkillsSection } from './components/sections/SkillsSection'
import { ProjectsSection } from './components/sections/ProjectsSection'
import { EducationSection } from './components/sections/EducationSection'
import { ContactSection } from './components/sections/ContactSection'
import { Footer } from './components/sections/Footer'

gsap.registerPlugin(ScrollTrigger)

export function App() {
  const lenisRef = useRef<Lenis | null>(null)
  const reducedMotion = useReducedMotion()
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current = null
      return
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(rafCallback)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(rafCallback)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reducedMotion])

  const handleNavigate = useCallback(
    (id: string) => {
      const target = document.getElementById(id)
      if (!target) return

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, { offset: -16, duration: 1.1 })
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
      }
    },
    [reducedMotion],
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#28363D] text-[#DEE1DD]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Preloader onComplete={() => setLoaded(true)} />
        <Navbar onNavigate={handleNavigate} />

        <main
          id="main-content"
          className={loaded ? 'opacity-100 transition-opacity duration-300' : 'opacity-95'}
        >
          <HeroSection onNavigate={handleNavigate} />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <ContactSection />
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  )
}

export default App
