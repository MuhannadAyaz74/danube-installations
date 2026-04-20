import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check } from 'lucide-react'
import danubeLogo from '../assets/danube-logo.svg'

gsap.registerPlugin(ScrollTrigger)

const POINTS = [
  'Eigene Techniker — keine Subunternehmer',
  'ÖVGW-Zertifiziert · WKO-Mitglied',
  'Partner: Vogel-Noot · MS Toshiba',
]

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.gs-left', { x: -70, opacity: 0 }, { x: 0, opacity: 1, duration: 1.05, ease: 'power3.out', scrollTrigger: { trigger: '.gs-left', start: 'top 85%' } })
      gsap.fromTo('.gs-right', { x: 70, opacity: 0 }, { x: 0, opacity: 1, duration: 1.05, ease: 'power3.out', scrollTrigger: { trigger: '.gs-right', start: 'top 85%' } })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="uber-uns" ref={ref} className="w-full bg-navy py-24 md:py-32 text-white">
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-center">

        {/* Logo panel — prominent use of the logo */}
        <div className="gs-left flex flex-col items-center justify-center bg-white/4 rounded-[2rem] p-14 min-h-[420px] border border-white/8 relative overflow-hidden group">
          {/* Glowing orbs behind logo */}
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-signal/10 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute -left-10 -top-10 w-48 h-48 bg-brand/10 rounded-full blur-[60px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-brand/5 to-transparent pointer-events-none rounded-b-[2rem]" />

          {/* THE LOGO — large and centred */}
          <img
            src={danubeLogo}
            alt="Danube GmbH Logo"
            className="relative z-10 w-full max-w-[300px] group-hover:scale-105 transition-transform duration-700"
          />

          {/* Subtitle below logo */}
          <div className="mt-8 bg-brand/15 border border-brand/25 rounded-xl px-6 py-3 relative z-10 text-center">
            <span className="font-mono text-brand text-[0.82rem] font-bold uppercase tracking-tight">
              Installationen & Real Estate Development GmbH
            </span>
          </div>
        </div>

        {/* Story text */}
        <div className="gs-right">
          <p className="font-mono text-brand text-[0.7rem] uppercase tracking-[0.2em] mb-4 font-bold">ÜBER UNS</p>
          <h2 className="font-heading font-bold leading-[1.08] tracking-tight mb-4" style={{ fontSize: 'clamp(2.2rem,3.8vw,3.2rem)' }}>
            Wiener Handwerk.<br />Verlässlich seit 2009.
          </h2>
          <p className="font-drama italic text-white/65 text-[1.4rem] mb-8">Ihr Partner für Gas, Heizung und Rohre.</p>
          <p className="font-body text-white/55 text-[1.05rem] leading-[1.75] max-w-[540px] mb-12">
            Danube GmbH ist ein lizenzierter Installationsbetrieb mit Sitz im 9. Bezirk Wien. Seit über 15 Jahren betreuen wir Privatpersonen, Hausverwaltungen und Immobilienentwickler in der gesamten Wiener Stadtregion — mit Qualität, Transparenz und echter Verlässlichkeit.
          </p>
          <ul className="space-y-4 font-body font-bold text-white/85">
            {POINTS.map(p => (
              <li key={p} className="flex items-center gap-4">
                <Check size={22} className="text-brand shrink-0" /> {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
