import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, Phone, Smartphone, Mail, Navigation } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function Location() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.gs-up',
        { y: 70, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.1,
          scrollTrigger: { trigger: '.gs-up', start: 'top 88%' } }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="kontakt" ref={ref} className="w-full bg-navy py-24 md:py-32 text-white">
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">

        {/* Contact info */}
        <div className="gs-up">
          <p className="font-mono text-brand text-[0.7rem] uppercase tracking-[0.2em] mb-4 font-bold">KONTAKT & STANDORT</p>
          <h2 className="font-heading font-bold mb-12 tracking-tight" style={{ fontSize: 'clamp(2.2rem,3.8vw,3rem)' }}>Finden Sie uns.</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
            {[
              { icon: MapPin, label: 'Prochàskagasse 11\n1090 Wien', href: null },
              { icon: Phone, label: '+43 1 920 32 35', href: 'tel:+4319203235' },
              { icon: Smartphone, label: '+43 699 19 20 30 32', href: 'tel:+4369919203032' },
              { icon: Mail, label: 'office@danubegmbh.at', href: 'mailto:office@danubegmbh.at' },
            ].map(({ icon: Icon, label, href }) => {
              const inner = (
                <>
                  <div className="w-10 h-10 rounded-full bg-white/8 flex items-center justify-center shrink-0 text-brand">
                    <Icon size={18} />
                  </div>
                  <span className="text-white/70 font-body mt-1.5 leading-snug whitespace-pre-line">{label}</span>
                </>
              )
              return href ? (
                <a key={label} href={href} className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors group hover:[&>span]:text-white">
                  {inner}
                </a>
              ) : (
                <div key={label} className="flex items-start gap-4 p-4">{inner}</div>
              )
            })}
          </div>

          <div className="bg-white/4 rounded-[1.5rem] p-7 border border-white/8 mb-8">
            <div className="font-mono text-brand/45 text-[0.8rem] space-y-3.5 uppercase tracking-widest font-bold">
              <p className="flex justify-between gap-8">Büro: <span className="text-white/60">Mo – Fr 08:00 – 18:00</span></p>
              <p className="flex justify-between gap-8 pt-3.5 border-t border-white/8">
                Notdienst:
                <span className="text-signal flex items-center gap-2.5">
                  <span className="badge-dot block w-2 h-2 rounded-full bg-signal" />
                  Mo – So 00:00 – 24:00
                </span>
              </p>
            </div>
          </div>

          <a
            href="https://maps.google.com/?q=Prochaskagasse+11,+1090+Vienna"
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-brand text-white px-8 py-4 text-base shadow-brand hover:bg-brand/90"
          >
            <Navigation size={18} /> In Google Maps öffnen
          </a>
        </div>

        {/* Map */}
        <div className="gs-up bg-[#0A2030] rounded-[2rem] overflow-hidden w-full aspect-[4/3] lg:aspect-auto lg:min-h-[500px] border border-white/8 relative group shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white/20">
            <MapPin size={36} className="mb-3" />
            <span className="font-mono text-xs tracking-widest uppercase">Karte lädt...</span>
          </div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2658.3!2d16.355!3d48.218!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476d07d5c5a67c5b%3A0x7cfa3b2b012c8ec0!2sProch%C3%A0skagasse%2011%2C%201090%20Wien!5e0!3m2!1sde!2sat!4v1700000000000"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="relative z-10 w-full h-full grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-out"
            title="Danube GmbH Standort"
          />
        </div>
      </div>
    </section>
  )
}
