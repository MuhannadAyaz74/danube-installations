import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { PhoneCall, CheckCircle } from 'lucide-react'

export default function Hero() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero text stagger
      gsap.fromTo('.hero-elem',
        { y: 55, opacity: 0, filter: 'blur(6px)' },
        {
          y: 0, opacity: 1, filter: 'blur(0px)',
          duration: 1.1,
          ease: 'power3.out',
          stagger: 0.1,
          delay: 0.2,
          clearProps: 'filter',
        }
      )
      // Subtle Ken-Burns zoom on bg image
      gsap.fromTo('#hero-bg',
        { scale: 1.08 },
        { scale: 1, duration: 2.4, ease: 'power1.out' }
      )
      // Badge slide in from right
      gsap.fromTo('#hero-badge',
        { x: 50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.75 }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const trust = [
    'Lizenzierter Gasbetrieb',
    '15+ Jahre Erfahrung',
    'Kostenlose Inspektion',
    '500+ Projekte Wien',
  ]

  return (
    <section
      ref={sectionRef}
      className="relative h-[100dvh] min-h-[620px] w-full flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          id="hero-bg"
          src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=2000&q=80"
          alt="Professioneller Gasinstallateur Wien"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/70 to-navy/20" />
      </div>

      {/* Emergency badge */}
      <div
        id="hero-badge"
        className="absolute top-28 right-8 z-20 hidden sm:flex flex-col items-end gap-2"
      >
        <div className="bg-signal text-white px-5 py-2.5 rounded-full font-bold shadow-red flex items-center gap-3 text-sm">
          <span className="badge-dot block w-2.5 h-2.5 rounded-full bg-white/90" />
          NOTDIENST AKTIV — 24/7
        </div>
        <div className="font-mono text-white/70 text-[0.66rem] uppercase tracking-widest bg-navy/50 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/10">
          Anfahrt in 60 Minuten
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 w-full pt-20">
        <div className="max-w-[680px]">
          <p className="hero-elem font-mono text-brand uppercase text-[0.65rem] tracking-[0.2em] mb-6 font-bold">
            Wien · Installationen · 24/7 Notdienst
          </p>
          <h1
            className="hero-elem font-heading font-extrabold text-white leading-[0.93] tracking-tight mb-5"
            style={{ fontSize: 'clamp(3.2rem,7vw,6.2rem)' }}
          >
            Gas. Heizung.<br />Rohre.<br />Sofort.
          </h1>
          <p
            className="hero-elem font-drama italic text-white/75 mb-5"
            style={{ fontSize: 'clamp(1.5rem,2.8vw,2.2rem)' }}
          >
            Zuverlässig in ganz Wien — rund um die Uhr.
          </p>
          <p className="hero-elem font-body text-white/60 text-[1.05rem] leading-relaxed max-w-[500px] mb-10">
            Danube GmbH — Ihr lizenzierter Spezialist für Gasinstallationen,
            Heizungssysteme, Rohrreparaturen und 24/7-Notdienst in Wien.
            Wir sind in 60 Minuten bei Ihnen.
          </p>
          <div className="hero-elem flex flex-col sm:flex-row gap-4">
            <a href="#lead-form" className="btn bg-brand text-white px-9 py-4 text-base shadow-brand">
              Kostenloses Angebot
            </a>
            <a href="tel:+4319203235" className="btn border-2 border-white/40 text-white px-9 py-4 text-base hover:border-white/70 hover:bg-white/5 transition-colors">
              <PhoneCall size={19} /> Jetzt anrufen (24/7)
            </a>
          </div>
        </div>
      </div>

      {/* Trust strip */}
      <div className="hero-elem absolute bottom-0 w-full bg-white/8 backdrop-blur-md border-t border-white/10 py-4 z-10">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-wrap justify-between md:justify-center md:gap-14 text-white/85 text-sm font-semibold gap-y-3">
          {trust.map((t) => (
            <span key={t} className="flex items-center gap-2.5">
              <CheckCircle size={15} className="text-brand shrink-0" /> {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
