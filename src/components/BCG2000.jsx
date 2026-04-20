import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CheckCircle2, Check } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const BENEFITS = [
  'Kein Aufbruch von Böden oder Wänden',
  'Fertig in einem Tag',
  'Zertifiziert nach ÖVGW-Normen',
  'Bis zu 40% günstiger als konventionelle Sanierung',
]

export default function BCG2000() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.gs-left',
        { x: -70, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.05, ease: 'power3.out',
          scrollTrigger: { trigger: '.gs-left', start: 'top 85%' } }
      )
      gsap.fromTo('.gs-right',
        { x: 70, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.05, ease: 'power3.out',
          scrollTrigger: { trigger: '.gs-right', start: 'top 85%' } }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="w-full bg-navy py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* Left */}
        <div className="gs-left">
          <p className="font-mono text-brand text-[0.7rem] uppercase tracking-[0.2em] mb-5 font-bold">EXKLUSIVES VERFAHREN</p>
          <h2 className="font-heading text-white font-bold leading-[1.02] tracking-tight mb-5" style={{ fontSize: 'clamp(2rem,4vw,3.2rem)' }}>
            BCG 2000 —<br />Gasleitungen sanieren<br />ohne Aufgrabung.
          </h2>
          <p className="font-drama italic text-white/65 text-[1.45rem] mb-8">Schneller. Sauberer. Günstiger.</p>
          <p className="font-body text-white/55 text-[1rem] leading-[1.75] max-w-[500px] mb-8">
            Das BCG 2000-Verfahren dichtet und saniert Gasleitungen vollständig, ohne Mauern aufzubrechen oder Böden aufzugraben. Keine Baustelle. Kein Staub. Minimale Beeinträchtigung.
          </p>
          <ul className="space-y-3.5 mb-10">
            {BENEFITS.map((b) => (
              <li key={b} className="flex items-center gap-3.5 font-mono text-white/75 text-[0.88rem]">
                <CheckCircle2 size={20} className="text-brand shrink-0" /> {b}
              </li>
            ))}
          </ul>
          <a href="#lead-form" className="btn bg-brand text-white px-10 py-4 text-base shadow-brand">
            BCG 2000 anfragen
          </a>
        </div>

        {/* Right image */}
        <div className="gs-right relative min-h-[420px] lg:h-[580px] w-full rounded-[2rem] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
          <img
            src="https://images.unsplash.com/photo-1621905252472-7407089b09df?auto=format&fit=crop&w=900&q=80"
            alt="BCG 2000 Gasleitung"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8">
            <div className="btn bg-brand text-white px-5 py-2.5 font-mono text-[0.85rem] shadow-brand">
              <Check size={16} /> Tag 1 abgeschlossen
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
