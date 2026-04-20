import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  { num: '01', color: 'bg-signal shadow-red', title: 'Kontakt aufnehmen', body: 'Rufen Sie an oder füllen Sie das Formular aus — 24/7 erreichbar.' },
  { num: '02', color: 'bg-brand shadow-brand', title: 'Wir besichtigen', body: 'Unser Techniker kommt zur kostenlosen Erstinspektion zu Ihnen.' },
  { num: '03', color: 'bg-navy shadow-vienna', title: 'Wir reparieren', body: 'Schnelle, saubere Arbeit — mit Abnahmeprotokoll.' },
]

export default function Process() {
  const ref = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.gs-step',
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.85, ease: 'back.out(1.4)', stagger: 0.22,
          scrollTrigger: { trigger: '.gs-step', start: 'top 85%',
            onEnter: () => {
              gsap.to(lineRef.current, { scaleX: 1, duration: 1.2, ease: 'power2.inOut', delay: 0.2 })
            },
          },
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="w-full bg-ice py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="text-center mb-24 gs-reveal">
          <p className="font-mono text-brand text-[0.7rem] uppercase tracking-[0.2em] mb-4 font-bold">IN 3 SCHRITTEN ZUM ERGEBNIS</p>
          <h2 className="font-heading text-charcoal font-bold tracking-tight" style={{ fontSize: 'clamp(2.2rem,4vw,3.5rem)' }}>
            Einfach. Transparent. Fertig.
          </h2>
        </div>

        <div className="relative max-w-[1050px] mx-auto">
          {/* Connector line */}
          <div
            ref={lineRef}
            className="process-line hidden md:block absolute top-9 left-[16%] right-[16%] h-[2px] z-0"
            style={{ transform: 'scaleX(0)' }}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative z-10">
            {STEPS.map(({ num, color, title, body }) => (
              <div key={num} className="gs-step flex flex-col items-center text-center">
                <div className={`w-[72px] h-[72px] rounded-full ${color} text-white font-heading text-3xl font-bold flex items-center justify-center mb-8`}>
                  {num}
                </div>
                <h3 className="font-heading text-charcoal text-[1.45rem] font-bold mb-3">{title}</h3>
                <p className="font-body text-charcoal/55 leading-relaxed max-w-[260px]">{body}</p>
              </div>
            ))}
          </div>

          <p className="text-center mt-16 font-body font-semibold text-charcoal/45 gs-reveal">
            Notfälle: Schritt 2 und 3 noch am selben Tag.
          </p>
        </div>
      </div>
    </section>
  )
}
