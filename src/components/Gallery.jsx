import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ZoomIn, CheckCircle } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const TABS = ['Alle', 'Heizung', 'Gasinstallation', 'Kanalreinigung', 'Renovierung']

const ITEMS = [
  {
    img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
    alt: 'Badezimmer Sanierung',
    title: 'Badezimmer Sanierung · 1190 Wien',
    desc: 'Komplette Neuverrohrung, Fußbodenheizung und Modernisierung der sanitären Anlagen.',
    cat: 'Renovierung',
  },
  {
    img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
    alt: 'Gasleitung Sanierung',
    title: 'Gasleitung Sanierung · 1090 Wien',
    desc: 'BCG 2000-Verfahren an Steigleitung im Altbau — Fertigstellung in nur 1 Tag.',
    cat: 'Gasinstallation',
  },
  {
    img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80',
    alt: 'Kesseltausch',
    title: 'Kesseltausch · 1030 Wien',
    desc: 'Deinstallation alter Gusskessel und Montage einer hocheffizienten Gas-Brennwerttherme.',
    cat: 'Heizung',
  },
]

export default function Gallery() {
  const [active, setActive] = useState('Alle')
  const ref = useRef(null)

  const filtered = active === 'Alle' ? ITEMS : ITEMS.filter(i => i.cat === active)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.gallery-item',
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.75, ease: 'power3.out', stagger: 0.15,
          scrollTrigger: { trigger: '.gallery-item', start: 'top 88%' },
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [active])

  return (
    <section id="projekte" ref={ref} className="w-full bg-ice py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="mb-14 text-center md:text-left gs-reveal">
          <p className="font-mono text-brand text-[0.7rem] uppercase tracking-[0.2em] mb-4 font-bold">BILDERGALERIE</p>
          <h2 className="font-heading text-charcoal font-bold mb-3 tracking-tight" style={{ fontSize: 'clamp(2.2rem,3.8vw,3rem)' }}>
            Vorher & Nachher.
          </h2>
          <p className="font-drama italic text-steel" style={{ fontSize: 'clamp(1.4rem,2.5vw,1.8rem)' }}>
            Echte Projekte. Echte Ergebnisse.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center md:justify-start">
          {TABS.map(t => (
            <button
              key={t}
              className={`tab-btn ${t === active ? 'active' : ''}`}
              onClick={() => setActive(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map(item => (
            <div key={item.title} className="gallery-item bg-white rounded-[1.5rem] overflow-hidden shadow-vienna hover:shadow-xl transition-shadow duration-500 flex flex-col group">
              <div className="overflow-hidden aspect-[4/3] relative">
                <img
                  src={item.img}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/15 transition-colors duration-500 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm text-navy flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-400">
                    <ZoomIn size={22} />
                  </div>
                </div>
              </div>
              <div className="p-7 flex-grow flex flex-col border-t border-mist/30">
                <h4 className="font-heading text-charcoal text-[1.2rem] font-bold mb-2.5 tracking-wide">{item.title}</h4>
                <p className="font-body text-charcoal/55 text-[0.92rem] mb-5 flex-grow leading-relaxed">{item.desc}</p>
                <p className="font-mono text-success text-[0.78rem] font-bold flex items-center gap-2 pt-4 border-t border-mist/40 mt-auto">
                  <CheckCircle size={15} /> Abgenommen
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
