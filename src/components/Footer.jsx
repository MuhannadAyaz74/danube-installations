import { MapPin, Phone, Mail } from 'lucide-react'
import danubeLogo from '../assets/danube-logo.svg'

const SERVICES = ['Gasinstallation', 'Heizungsanlagen', 'BCG 2000 Verfahren', 'Kanalreinigung', '24/7 Notdienst', 'Rohrreparatur']
const COMPANY = [
  { label: 'Über uns', href: '#uber-uns' },
  { label: 'Projekte & Galerie', href: '#projekte' },
  { label: 'Partner', href: '#' },
  { label: 'Karriere', href: '#' },
  { label: 'Kontakt', href: '#kontakt' },
]

export default function Footer() {
  return (
    <footer className="w-full bg-[#03111E] pt-20 pb-8 text-white border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8 mb-16">

          {/* Brand */}
          <div className="flex flex-col gap-5 max-w-[260px]">
            <img src={danubeLogo} alt="Danube GmbH" className="h-12 w-auto" />
            <p className="font-body text-white/40 text-[0.92rem] leading-relaxed">
              Installationen & Real Estate Development GmbH<br />Wien, Österreich
            </p>
            <div className="flex items-center gap-3 bg-white/5 w-max px-4 py-2 rounded-full border border-white/8">
              <span className="badge-dot block w-2 h-2 rounded-full bg-success" />
              <span className="font-mono text-success text-[0.72rem] uppercase tracking-widest font-bold">Notdienst aktiv</span>
            </div>
          </div>

          {/* Services */}
          <div className="lg:pl-6">
            <h4 className="font-heading font-bold text-white/75 text-[1rem] uppercase tracking-widest mb-7">Leistungen</h4>
            <ul className="space-y-3.5 font-body text-white/40 text-[0.95rem]">
              {SERVICES.map(s => (
                <li key={s}>
                  <a href="#leistungen" className={`hover:text-brand transition-colors ${s === '24/7 Notdienst' ? 'text-signal font-bold' : ''}`}>{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:pl-2">
            <h4 className="font-heading font-bold text-white/75 text-[1rem] uppercase tracking-widest mb-7">Unternehmen</h4>
            <ul className="space-y-3.5 font-body text-white/40 text-[0.95rem]">
              {COMPANY.map(({ label, href }) => (
                <li key={label}><a href={href} className="hover:text-brand transition-colors">{label}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-white/75 text-[1rem] uppercase tracking-widest mb-7">Kontakt</h4>
            <ul className="space-y-4 font-body text-white/45 text-[0.95rem]">
              <li className="flex items-start gap-3"><MapPin size={15} className="text-brand shrink-0 mt-0.5" /> Prochàskagasse 11, 1090 Wien</li>
              <li className="flex items-start gap-3"><Phone size={15} className="text-brand shrink-0 mt-0.5" /> +43 1 920 32 35</li>
              <li className="flex items-start gap-3"><Mail size={15} className="text-brand shrink-0 mt-0.5" /> office@danubegmbh.at</li>
            </ul>
            <div className="mt-8 pt-6 border-t border-white/8 flex gap-7 font-heading font-bold uppercase text-[0.85rem] tracking-widest text-white/18 flex-wrap">
              <span>Vogel-Noot</span>
              <span>MS Toshiba</span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/8 pt-7 flex flex-col md:flex-row justify-between items-center gap-5">
          <p className="font-body text-white/25 text-[0.88rem]">
            © {new Date().getFullYear()} Danube Installationen & Real Estate Development GmbH
          </p>
          <div className="flex gap-7 font-body text-white/25 text-[0.88rem] flex-wrap justify-center">
            <a href="#" className="hover:text-white/55 transition-colors">Impressum</a>
            <a href="#" className="hover:text-white/55 transition-colors">Datenschutzerklärung</a>
            <a href="#" className="hover:text-white/55 transition-colors">AGB</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
