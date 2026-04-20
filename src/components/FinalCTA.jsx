import { PhoneCall } from 'lucide-react'

export default function FinalCTA() {
  return (
    <section className="w-full relative py-36 lg:py-44 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1549487282-eeb7a988d5e8?auto=format&fit=crop&w=2000&q=80"
          alt="Wien Nacht"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/96 via-navy/88 to-navy/75" />
      </div>

      <div className="relative z-10 max-w-[860px] mx-auto px-6 flex flex-col items-center text-center gs-reveal">
        <div className="bg-signal text-white px-6 py-2.5 rounded-full font-bold shadow-red flex items-center gap-3 text-sm mb-10 uppercase tracking-wider">
          <span className="badge-dot block w-2.5 h-2.5 rounded-full bg-white/90" />
          24/7 NOTDIENST AKTIV
        </div>

        <h2
          className="font-heading font-extrabold text-white leading-[0.93] tracking-tight mb-6 drop-shadow-lg"
          style={{ fontSize: 'clamp(2.4rem,6vw,5rem)' }}
        >
          Rohrbruch? Gasgeruch?<br />Heizung ausgefallen?
        </h2>

        <p className="font-drama italic text-white/75 mb-7" style={{ fontSize: 'clamp(1.4rem,2.8vw,2.3rem)' }}>
          Wir sind in 60 Minuten bei Ihnen.
        </p>

        <p className="font-body text-white/50 text-[1rem] mb-12 uppercase tracking-[0.2em] font-semibold">
          Lizenziert · Transparent · Sofort
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center w-full sm:w-auto">
          <a
            href="tel:+4319203235"
            className="btn bg-signal text-white border-2 border-signal px-12 py-5 text-[1.15rem] shadow-red hover:bg-white hover:text-signal hover:border-white transition-colors duration-300"
          >
            <PhoneCall size={22} /> Jetzt anrufen
          </a>
          <a
            href="#lead-form"
            className="btn border-2 border-white/30 hover:border-white/70 hover:bg-white/8 text-white px-12 py-5 text-[1.15rem] transition-colors duration-300 backdrop-blur-sm"
          >
            Angebot anfordern
          </a>
        </div>

        <p className="font-mono text-white/35 text-[0.78rem] mt-10 tracking-widest uppercase">
          Antwortzeit: unter 5 Minuten telefonisch
        </p>
      </div>
    </section>
  )
}
