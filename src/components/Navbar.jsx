import { useEffect, useRef, useState } from 'react'
import { Phone, Menu, X } from 'lucide-react'
import danubeLogo from '../assets/danube-logo.svg'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const scrollTo = (id) => {
    closeMenu()
    const el = document.querySelector(id)
    if (el) window.__lenis?.scrollTo(el, { offset: -80, duration: 1.4 })
  }

  const NAV_LINKS = [
    { label: 'Leistungen', href: '#leistungen' },
    { label: 'Über uns',   href: '#uber-uns' },
    { label: 'Projekte',   href: '#projekte' },
    { label: 'Kontakt',    href: '#kontakt' },
  ]

  return (
    <>
      {/* ── Desktop Navbar ── */}
      <header
        id="navbar"
        className={`fixed top-0 w-full z-40 ${scrolled ? 'scrolled' : 'bg-transparent'}`}
      >
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => scrollTo('#root')} className="shrink-0">
            <img
              src={danubeLogo}
              alt="Danube GmbH"
              className="h-11 w-auto"
            />
          </button>

          {/* Desktop links */}
          <nav className="hidden md:flex gap-8 text-white/90 font-body font-semibold text-sm tracking-wide">
            {NAV_LINKS.map(({ label, href }) => (
              <button
                key={href}
                onClick={() => scrollTo(href)}
                className="hover:text-brand transition-colors duration-200 bg-transparent border-0"
              >
                {label}
              </button>
            ))}
          </nav>

          {/* CTAs */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+4319203235"
              className="btn bg-signal text-white px-4 py-2.5 text-sm shadow-red hover:bg-signal/90"
            >
              <Phone size={15} />
              <span className="hidden sm:inline font-mono font-bold">+43 1 920 32 35</span>
            </a>
            <button
              onClick={() => scrollTo('#lead-form')}
              className="hidden lg:flex btn bg-brand text-white px-6 py-2.5 text-sm shadow-brand hover:bg-brand/90"
            >
              Angebot anfordern
            </button>
            <button
              className="md:hidden text-white p-1"
              onClick={() => setMenuOpen(true)}
              aria-label="Menu"
            >
              <Menu size={26} />
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Menu ── */}
      <div
        className="fixed inset-0 bg-navy/98 backdrop-blur-xl z-[45] flex flex-col justify-center items-center gap-7 transition-transform duration-500 ease-in-out"
        style={{ transform: menuOpen ? 'translateY(0)' : 'translateY(-100%)' }}
      >
        <button
          className="absolute top-6 right-6 text-white/60 hover:text-white"
          onClick={closeMenu}
        >
          <X size={30} />
        </button>

        {/* Large logo centred in mobile menu */}
        <img src={danubeLogo} alt="Danube GmbH" className="h-16 w-auto mb-4" />

        {NAV_LINKS.map(({ label, href }) => (
          <button
            key={href}
            onClick={() => scrollTo(href)}
            className="font-heading text-3xl text-white hover:text-brand transition-colors bg-transparent border-0"
          >
            {label}
          </button>
        ))}

        <div className="absolute bottom-10 w-full px-6">
          <a
            href="tel:+4319203235"
            className="btn bg-signal text-white px-6 py-4 w-full text-xl justify-center shadow-red"
          >
            <Phone size={22} /> +43 1 920 32 35
          </a>
        </div>
      </div>
    </>
  )
}
