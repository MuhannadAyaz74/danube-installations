import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Wrench, Flame, Droplets, AlarmClock, ArrowRight, PhoneCall } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const CARDS = [
  {
    icon: Wrench,
    iconBg: 'bg-signal/10',
    iconColor: 'text-signal',
    title: 'Gasinstallation & Reparatur',
    body: 'Dichtheitsprüfung, Rohrtausch und Neuinstallationen — alle Arbeiten nach ÖVGW-Norm, mit Abnahmeprotokoll. Auch BCG 2000 Sanierung ohne Aufgrabung.',
    badge: 'BCG 2000 — kein Aufbruch nötig',
    badgeBg: 'bg-yellow/15 border border-yellow/30 text-charcoal/80',
    cta: { text: 'Mehr erfahren', color: 'text-signal' },
    emergency: false,
  },
  {
    icon: Flame,
    iconBg: 'bg-brand/10',
    iconColor: 'text-brand',
    title: 'Heizungsanlagen & Kessel',
    body: 'Gasthermen, Zentralheizungen und Kesseltausch — Installation, Wartung und Reparatur aller gängigen Fabrikate. Jahreswartungsverträge verfügbar.',
    badge: 'Vogel-Noot Partner · MS Toshiba',
    badgeBg: 'bg-mist/40 border border-mist text-charcoal/70',
    cta: { text: 'Mehr erfahren', color: 'text-brand' },
    emergency: false,
  },
  {
    icon: Droplets,
    iconBg: 'bg-steel/10',
    iconColor: 'text-steel',
    title: 'Kanalreinigung & Rohrreparatur',
    body: 'Verstopfte Abflüsse, Rohrbrüche und Kanalinspektion. Kupfer-, Edelstahl- und Kunststoffrohre — von der Wasseruhr bis zum Hahn.',
    badge: 'Sofort-Einsatz möglich',
    badgeBg: 'bg-success/10 border border-success/20 text-success',
    cta: { text: 'Mehr erfahren', color: 'text-steel' },
    emergency: false,
  },
  {
    icon: AlarmClock,
    title: '24/7 Notdienst',
    body: 'Gasgeruch? Rohrbruch? Heizung ausgefallen? Wir sind 24 Stunden, 7 Tage die Woche erreichbar — und in 60 Minuten bei Ihnen in Wien.',
    emergency: true,
  },
]

export default function Services() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.gs-card',
        { y: 55, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.15,
          scrollTrigger: { trigger: '.gs-card', start: 'top 88%' },
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="leistungen" ref={ref} className="w-full py-24 md:py-32 bg-ice">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="mb-16 gs-reveal">
          <p className="font-mono text-brand text-[0.7rem] tracking-[0.2em] uppercase mb-4 font-bold">LEISTUNGEN</p>
          <h2 className="font-heading text-charcoal font-bold mb-2" style={{ fontSize: 'clamp(2rem,4vw,3.5rem)' }}>
            Alles aus einer Hand.
          </h2>
          <p className="font-drama italic text-steel" style={{ fontSize: 'clamp(1.4rem,2.5vw,2rem)' }}>
            Schnell. Sauber. Zuverlässig.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {CARDS.map((card) =>
            card.emergency ? (
              <div key="emergency" className="gs-card service-card bg-signal rounded-[1.5rem] p-8 shadow-red text-white flex flex-col justify-between overflow-hidden relative group">
                <div className="absolute -right-6 -top-6 font-heading text-[9rem] text-white/5 select-none pointer-events-none leading-none group-hover:scale-110 transition-transform duration-700 origin-top-right">
                  24/7
                </div>
                <div className="relative z-10">
                  <div className="bg-white/15 w-14 h-14 rounded-xl flex items-center justify-center mb-6 backdrop-blur-sm">
                    <card.icon size={28} className="text-white" />
                  </div>
                  <h3 className="font-heading text-[1.4rem] font-bold mb-3 tracking-tight">{card.title}</h3>
                  <p className="font-body text-white/85 text-[0.95rem] leading-relaxed mb-8">{card.body}</p>
                </div>
                <div className="relative z-10">
                  <a href="tel:+4319203235" className="btn bg-white text-signal px-8 py-3.5 hover:bg-yellow hover:text-charcoal transition-colors">
                    <PhoneCall size={18} /> Jetzt anrufen
                  </a>
                  <p className="font-mono text-white/60 text-[0.78rem] mt-4 tracking-wider">+43 1 920 32 35</p>
                </div>
              </div>
            ) : (
              <div key={card.title} className="gs-card service-card bg-white rounded-[1.5rem] p-8 shadow-vienna flex flex-col h-full items-start group cursor-default">
                <div className={`${card.iconBg} ${card.iconColor} w-14 h-14 rounded-xl flex items-center justify-center mb-6 shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  <card.icon size={28} />
                </div>
                <h3 className="font-heading text-charcoal text-[1.4rem] font-bold mb-3 tracking-tight">{card.title}</h3>
                <p className="font-body text-charcoal/60 text-[0.95rem] leading-relaxed mb-6 flex-grow">{card.body}</p>
                <span className={`${card.badgeBg} rounded-full px-4 py-1.5 text-[0.8rem] font-bold inline-block mb-6`}>
                  {card.badge}
                </span>
                <span className={`${card.cta.color} font-bold text-sm flex items-center gap-1.5 group-hover:translate-x-2 transition-transform duration-300 mt-auto`}>
                  {card.cta.text} <ArrowRight size={15} />
                </span>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  )
}
