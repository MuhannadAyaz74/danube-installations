import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from '@studio-freight/lenis'

import Navbar       from './components/Navbar'
import Hero         from './components/Hero'
import TrustStrip   from './components/TrustStrip'
import Services     from './components/Services'
import BCG2000      from './components/BCG2000'
import Process      from './components/Process'
import LeadForm     from './components/LeadForm'
import About        from './components/About'
import Gallery      from './components/Gallery'
import Testimonials from './components/Testimonials'
import Location     from './components/Location'
import FinalCTA     from './components/FinalCTA'
import Footer       from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    // ── Lenis smooth scroll ─────────────────────
    const lenis = new Lenis({
      duration: 1.25,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    })

    // Expose globally so Navbar can call lenis.scrollTo
    window.__lenis = lenis

    // Sync with GSAP ticker
    gsap.ticker.add(time => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)

    // ── Generic gs-reveal animations ─────────────
    // These fire after components mount
    const revealTimer = setTimeout(() => {
      gsap.utils.toArray('.gs-reveal').forEach(el => {
        gsap.fromTo(el,
          { y: 45, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' },
          }
        )
      })
    }, 100)

    return () => {
      clearTimeout(revealTimer)
      lenis.destroy()
      gsap.ticker.remove(time => lenis.raf(time * 1000))
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <>
      {/* SVG noise texture overlay */}
      <svg
        className="pointer-events-none fixed inset-0 z-[60] h-full w-full opacity-[0.022]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <filter id="nf">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#nf)" />
      </svg>

      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <BCG2000 />
        <Process />
        <LeadForm />
        <About />
        <Gallery />
        <Testimonials />
        <Location />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
