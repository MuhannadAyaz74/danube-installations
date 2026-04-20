import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const REVIEWS = [
  {
    initials: 'TR',
    name: 'Thomas R.',
    area: 'Wien 1180',
    text: 'Gasgeruch am Sonntagabend — Danube war innerhalb von 40 Minuten da. Professionell, sauber, und der Preis war im Vorfeld klar und fair. Klare Empfehlung!',
  },
  {
    initials: 'MB',
    name: 'Maria B.',
    area: 'Wien 1090',
    text: 'Nachdem ein anderes Unternehmen uns wochenlang vertröstet hat, wurde der Heizungstausch hier in nur 2 Tagen komplett durchgeführt. Sehr professionelles Team!',
  },
  {
    initials: 'KS',
    name: 'Klaus S.',
    area: 'Wien 1010',
    text: 'Dank des BCG 2000 Verfahrens mussten in unserem Gründerzeit-Haus keine Fliesen abgeschlagen werden. Eine riesige Erleichterung beim Umbau!',
  },
]

export default function Testimonials() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.testimonial-card',
        { y: 55, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.18,
          scrollTrigger: { trigger: '.testimonial-card', start: 'top 88%' },
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="w-full bg-white py-24 md:py-32 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[35%] h-full bg-[radial-gradient(ellipse_at_right,rgba(26,171,240,0.04),transparent_70%)] pointer-events-none" />
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="mb-14 text-center md:text-left gs-reveal">
          <h2 className="font-heading text-charcoal font-bold mb-3 tracking-tight" style={{ fontSize: 'clamp(2.2rem,3.8vw,3.2rem)' }}>
            Kundenstimmen.
          </h2>
          <p className="font-drama italic text-steel" style={{ fontSize: 'clamp(1.4rem,2.2vw,1.8rem)' }}>
            Echte Erfahrungen aus Wien.
          </p>
        </div>

        <div className="flex md:grid overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-6 md:pb-0 gap-6 md:grid-cols-3 hide-scrollbar">
          {REVIEWS.map(({ initials, name, area, text }) => (
            <div
              key={name}
              className="testimonial-card snap-center shrink-0 w-[85vw] md:w-auto bg-ice rounded-[2rem] p-9 flex flex-col justify-between border border-mist/30 relative overflow-hidden group hover:shadow-vienna transition-shadow duration-500"
            >
              <div className="absolute -top-4 -left-2 font-drama text-[5rem] leading-none text-brand/10 pointer-events-none select-none">
                "
              </div>
              <p className="font-body text-charcoal text-[1.02rem] italic leading-[1.8] mb-8 relative z-10 pt-5">
                {text}
              </p>
              <div className="flex items-center gap-4 border-t border-mist/60 pt-7 mt-auto">
                <div className="w-11 h-11 rounded-full bg-steel text-white flex items-center justify-center font-heading text-base font-bold shrink-0">
                  {initials}
                </div>
                <div>
                  <p className="font-heading text-charcoal text-[1.05rem] font-bold">{name} · {area}</p>
                  <p className="font-mono text-brand text-[0.68rem] mt-1 font-bold tracking-widest uppercase">★★★★★ Google Rezension</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
