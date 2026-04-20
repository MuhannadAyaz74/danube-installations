import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Check, PhoneCall, Clock, ShieldCheck, BadgeCheck } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function LeadForm() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.gs-reveal',
        { y: 45, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: '.gs-reveal', start: 'top 88%' } }
      )
      gsap.fromTo('.gs-up',
        { y: 70, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: '.gs-up', start: 'top 88%' } }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="lead-form" ref={ref} className="w-full bg-white py-24 md:py-32 border-t border-mist/50">
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-10">

        {/* Form */}
        <div className="lg:col-span-7 gs-reveal">
          <p className="font-mono text-brand text-[0.7rem] uppercase tracking-[0.2em] mb-4 font-bold">KOSTENLOSE ANFRAGE</p>
          <h2 className="font-heading text-charcoal font-bold mb-10 tracking-tight" style={{ fontSize: 'clamp(2rem,3.5vw,3rem)' }}>
            Jetzt Angebot anfordern.
          </h2>

          <form action="mailto:office@danubegmbh.at" method="post" encType="text/plain" className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block font-body text-[0.82rem] text-charcoal mb-2 font-bold uppercase tracking-wider">Name</label>
                <input type="text" name="Name" className="form-input" placeholder="Ihr Name" />
              </div>
              <div>
                <label className="block font-body text-[0.82rem] text-charcoal mb-2 font-bold uppercase tracking-wider">
                  Telefon <span className="text-signal">*</span>
                </label>
                <input type="tel" name="Telefon" required className="form-input border-l-4 border-l-signal" placeholder="+43 ..." />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block font-body text-[0.82rem] text-charcoal mb-2 font-bold uppercase tracking-wider">E-Mail</label>
                <input type="email" name="Email" className="form-input" placeholder="ihre@email.at" />
              </div>
              <div>
                <label className="block font-body text-[0.82rem] text-charcoal mb-2 font-bold uppercase tracking-wider">Leistung</label>
                <div className="relative">
                  <select name="Leistung" className="form-input appearance-none cursor-pointer pr-10">
                    <option>Bitte wählen...</option>
                    <option>Gasinstallation</option>
                    <option>Heizung / Kessel</option>
                    <option>Kanalreinigung</option>
                    <option>BCG 2000</option>
                    <option>Notdienst</option>
                    <option>Rohrreparatur</option>
                    <option>Sonstiges</option>
                  </select>
                  <svg className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-charcoal/40 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
                </div>
              </div>
            </div>
            <div>
              <label className="block font-body text-[0.82rem] text-charcoal mb-2 font-bold uppercase tracking-wider">Nachricht (optional)</label>
              <textarea name="Nachricht" rows={4} className="form-input resize-none" placeholder="Wie können wir Ihnen helfen?" />
            </div>
            <button type="submit" className="btn bg-signal text-white w-full py-4 text-[1.05rem] shadow-red hover:bg-signal/90">
              Kostenlose Beratung anfordern <ArrowRight size={20} />
            </button>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-charcoal/45 text-[0.85rem] font-semibold border-t border-mist/50 pt-5">
              <span className="flex items-center gap-1.5"><Check size={15} className="text-success" /> Kein Verkaufsdruck</span>
              <span className="flex items-center gap-1.5"><Check size={15} className="text-success" /> Kostenlose Erstinspektion</span>
              <span className="flex items-center gap-1.5"><Check size={15} className="text-success" /> Antwort in unter 4 Stunden</span>
            </div>
          </form>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-5 gs-up">
          <div className="bg-navy rounded-[2rem] p-10 text-white h-full flex flex-col shadow-[0_24px_60px_rgba(6,33,56,0.18)] relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(26,171,240,0.07),transparent_70%)] pointer-events-none" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <span className="badge-dot block w-3 h-3 rounded-full bg-success" />
                <span className="font-mono text-success text-[0.82rem] font-bold uppercase tracking-widest">Notdienst aktiv — 24/7</span>
              </div>
              <h3 className="font-heading text-white font-bold mb-8 tracking-tight" style={{ fontSize: 'clamp(1.6rem,2.5vw,2rem)' }}>
                Lieber sofort anrufen?
              </h3>
              <a href="tel:+4319203235" className="btn bg-signal text-white w-full py-5 text-[1.3rem] shadow-red justify-center hover:bg-signal/90">
                <PhoneCall size={24} /> +43 1 920 32 35
              </a>
              <p className="font-body text-white/45 text-center text-sm mt-4 font-semibold">+43 699 19 20 30 32</p>
            </div>
            <div className="border-t border-white/8 my-8 relative z-10" />
            <ul className="space-y-5 font-body text-white/85 flex-grow relative z-10">
              <li className="flex items-center gap-4"><Clock size={18} className="text-brand shrink-0" /> In 60 Min. vor Ort</li>
              <li className="flex items-center gap-4"><ShieldCheck size={18} className="text-brand shrink-0" /> Zertifizierter Fachbetrieb</li>
              <li className="flex items-center gap-4"><BadgeCheck size={18} className="text-brand shrink-0" /> Transparente Preise</li>
            </ul>
            <div className="font-mono text-brand/45 text-[0.78rem] mt-8 pt-6 border-t border-white/8 space-y-2.5 relative z-10 uppercase tracking-widest font-bold">
              <p className="flex justify-between">Mo–So: <span className="text-white/65">00:00 – 24:00</span></p>
              <p className="flex justify-between">Büro: <span className="text-white/45">Mo–Fr 08:00–18:00</span></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
