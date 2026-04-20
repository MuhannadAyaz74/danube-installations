import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { label: 'SEIT', value: 2009, suffix: '', mono: true },
  { label: '', value: 500, suffix: '+', sub: 'Projekte in Wien' },
  { label: '', value: 60,  suffix: ' Min', sub: 'Ø Anfahrtszeit Notdienst' },
  { label: '', value: 98,  suffix: '%', sub: 'Kundenzufriedenheit' },
  { label: '', value: 100, suffix: '%', sub: 'Lizenziert & Zertifiziert', border: true },
]

const PARTNERS = ['ÖVGW Zertifiziert', 'Vogel-Noot Partner', 'MS Toshiba', 'WKO Mitglied']

export default function TrustStrip() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stat blocks fade up
      gsap.fromTo('.stat-block',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.1,
          scrollTrigger: { trigger: '.stat-block', start: 'top 88%' },
        }
      )
      // Count-up on each counter
      document.querySelectorAll('.count-num').forEach((el) => {
        const target = parseInt(el.dataset.target, 10)
        ScrollTrigger.create({
          trigger: el,
          start: 'top 90%',
          once: true,
          onEnter() {
            gsap.fromTo({ val: 0 }, { val: target }, {
              duration: 2,
              ease: 'power1.inOut',
              onUpdate() { el.textContent = Math.round(this.targets()[0].val) },
              onComplete() { el.textContent = target },
            })
          },
        })
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="w-full bg-navy py-20">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-wrap justify-between items-center gap-12 sm:gap-6">
          {STATS.map(({ label, value, suffix, sub, mono, border }) => (
            <div
              key={value}
              className={`stat-block w-[45%] sm:w-auto text-center sm:text-left ${border ? 'lg:border-l lg:border-white/10 lg:pl-10' : ''}`}
            >
              {label && <p className="font-mono text-brand/70 uppercase text-[0.72rem] mb-2 tracking-[0.15em] font-bold">{label}</p>}
              <p className="font-heading text-white text-5xl font-bold mb-2">
                <span className="count-num" data-target={value}>0</span>{suffix}
              </p>
              <div className="h-[2px] w-10 bg-brand/25 mb-2 mx-auto sm:mx-0 rounded-full" />
              {sub && <p className="font-body text-white/45 text-sm font-semibold">{sub}</p>}
            </div>
          ))}
        </div>

        <div className="border-t border-white/8 mt-16 pt-8 flex flex-wrap justify-center lg:justify-start gap-10">
          {PARTNERS.map((p) => (
            <span key={p} className="font-heading text-white/35 text-lg tracking-widest uppercase hover:text-white/65 transition-colors">
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
