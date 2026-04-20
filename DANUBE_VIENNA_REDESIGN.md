# Danube Installationen & Immobilienverwaltung GmbH — High-Converting Landing Page

## Brand Brief (Pre-Answered — Build Immediately)

| Field | Value |
|---|---|
| **Brand Name** | Danube — Installationen & Real Estate Development GmbH |
| **One-Line Purpose** | Vienna's trusted gas, heating & plumbing specialists — 24/7 emergency response since 2009 |
| **Aesthetic Preset** | Vienna Steel (custom — defined below) |
| **Value Propositions** | (1) 24/7 emergency response — on-site within 60 minutes · (2) Certified gas & heating specialists, licensed in Austria · (3) Transparent pricing — free inspection, no surprises |
| **Primary CTA** | Kostenloses Angebot anfordern (Get Free Quote) |
| **Secondary CTA** | 📞 Jetzt anrufen — 24/7 Notdienst |
| **Locale** | German (Austria) primary — English subtitles on key CTAs |
| **Address** | Prochàskagasse 11, 1090 Vienna |
| **Phone** | +43 1 920 32 35 / +43 699 19 20 30 32 |
| **Email** | office@danubegmbh.at |

> **Execution Directive:** Do not build a service listing — build a trust machine and lead generator. Every scroll is a step toward a booked appointment. The site competes against Viennese plumbers, not tech startups. Credibility, speed, and emergency availability are the three core conversion levers. Eliminate all dated construction-website clichés. This is modern Austrian craftsmanship presented with surgical clarity.

---

## Locked Aesthetic Preset — "Vienna Steel"

A precision engineering workshop meets a Viennese Ringstrasse institution.
Authoritative. Trustworthy. Urgency-driven without being cheap.

### Design Tokens

| Token | Role | Value |
|---|---|---|
| `--navy` | Primary / dark bg | `#0D1B2A` |
| `--steel` | Mid-tone surface | `#1E3A5F` |
| `--ice` | Page background | `#F0F4F8` |
| `--signal` | Accent / CTA / Emergency | `#E63946` |
| `--gold` | Trust / highlights | `#F4A300` |
| `--charcoal` | Body text | `#1A1A2E` |
| `--mist` | Subtle border / divider | `#D4DCE6` |
| `--success` | Confirmation / online | `#2DC653` |
| `--white` | Cards / surfaces | `#FFFFFF` |

### Typography System

| Role | Font | Weight / Style |
|---|---|---|
| Heading (sans) | **"Barlow Condensed"** | 700–800, tracking `-0.02em` |
| Drama (serif) | **"Playfair Display"** | 400 Italic |
| Body | **"Source Sans 3"** | 400 / 600 |
| Data / mono | **"JetBrains Mono"** | 400 |

### Image Mood — Unsplash Keywords

| Usage | Keywords / Source |
|---|---|
| Hero bg | `gas pipe technician professional work vienna` |
| Emergency section | `emergency plumber night work tools` |
| Heating section | `modern boiler heating system installation` |
| Drain section | `plumber drain cleaning professional` |
| Gas pipeline | `gas pipeline industrial technician welding` |
| About / Team | **USE EXISTING:** `/assets/danube-logo.png` (Danube wave logo from site) |
| Process bg | `vienna city architecture aerial blue` |
| Gallery before | `bathroom old pipes repair before` |
| Gallery after | `modern bathroom renovation complete` |
| CTA section bg | `vienna rooftop city night lights` |

### Visual System Rules

- Global CSS noise overlay: inline SVG `<feTurbulence>` at `0.03` opacity — eliminates flat digital look
- Border radius system: `rounded-[1rem]` (cards), `rounded-[2rem]` (sections), `rounded-full` (pills/badges/CTAs)
- No gradients except: `from-[#0D1B2A] via-[#0D1B2A]/85 to-transparent` for image overlays
- Emergency red accent: `#E63946` used ONLY for: CTA buttons, urgency messaging, emergency badge — never decoratively
- Shadow system: `shadow-[0_4px_32px_rgba(13,27,42,0.10)]` on all cards
- Spacing scale: `py-[120px]` sections desktop, `py-[72px]` mobile
- Sticky header: always visible, collapses to compact state after 80px scroll

---

## Business Strategy Layer

### Target Personas

**Persona 1 — "Der Notfall-Hausbesitzer" (Emergency Homeowner)**
- Age: 45–65 · Owner-occupied flat/house in Vienna
- Pain: Gas leak smell, broken boiler in winter, blocked drain flooding
- Trigger: Search "Gasinstallateur Wien Notfall" at 10pm
- Needs: Fast response, licensed professional, transparent price
- Buying signal: Calls within 30 seconds of landing, needs phone prominent

**Persona 2 — "Der Immobilienverwalter" (Property Manager)**
- Age: 35–55 · Manages 5–50 residential units
- Pain: Coordinating multiple contractors, compliance documentation
- Trigger: Tenant complaint, annual heating service due, BCG 2000 gas line sealing
- Needs: Reliable recurring partner, invoicing, documentation
- Buying signal: Fills out quote form, wants callback during business hours

**Persona 3 — "Der Neubaubesitzer" (New Installation Client)**
- Age: 30–50 · Recently purchased or renovating property
- Pain: Needs new gas connection, heating system, or full bathroom plumbing
- Trigger: Renovation project start, building permit acquired
- Needs: Turnkey solution, certified work, permits handled
- Buying signal: Requests detailed quote, multiple service types

### Unique Selling Proposition (USP)
> "Wien's 24/7 Gas & Heizungsnotdienst — lizenziert, transparent, sofort."
> Vienna's emergency gas & heating service — licensed, transparent pricing, immediate response.

### Key Conversion Levers
1. **Speed** — "60-Minuten Anfahrt" (60-minute response) prominently displayed
2. **Licensing** — Austrian gas certification (ÖVGW) badge visible in hero
3. **Price transparency** — "Kostenlose Erstinspektion" (free first inspection) reduces risk
4. **BCG 2000** — Unique proprietary method for no-demolition gas pipe sealing
5. **24/7 availability** — Phone number always sticky and tappable

---

## Component Architecture

### A. STICKY NAVBAR — "Der Notruf-Anker"

**Behavior:** Fixed. Full-width with max-width container.
- **Default state:** `bg-[#0D1B2A]`, white logo + links, visible immediately
- **Scrolled state:** `bg-[#0D1B2A]/95 backdrop-blur-md shadow-lg`
- **Logo:** Danube wave SVG wordmark + "DANUBE" in Barlow Condensed 700

**Nav links (4):** Leistungen · Über uns · Projekte · Kontakt

**RIGHT SIDE — two items always visible:**
```
[pill, bg-[#E63946], rounded-full, animate-pulse if mobile]
📞 +43 1 920 32 35    ← tappable on mobile, highest priority
[pill, bg-[#F4A300] text-[#0D1B2A], rounded-full, desktop only]
Angebot anfordern
```

**Mobile:** Hamburger icon. Full-screen dark overlay nav with phone CTA pinned to bottom.

---

### B. HERO SECTION — "Der erste Eindruck"

**Layout:** `100dvh`. Full-bleed Unsplash image (professional gas technician at work, Vienna context). Overlay: `bg-gradient-to-r from-[#0D1B2A]/92 via-[#0D1B2A]/65 to-transparent`.

**Content — left-aligned, vertical center:**

```
[JetBrains Mono, gold, uppercase, 0.65rem tracking-widest]
WIEN · INSTALLATIONEN · 24/7 NOTDIENST

[Barlow Condensed 800, white, clamp(3.5rem,7vw,6rem), line-height: 0.95]
Gas. Heizung.
Rohre.
Sofort.

[Playfair Display Italic, white/75, clamp(1.6rem,3vw,2.4rem)]
Zuverlässig in ganz Wien — rund um die Uhr.

[Source Sans 3 400, white/65, max-width: 520px, 1.1rem, leading-relaxed]
Danube GmbH — Ihr lizenzierter Spezialist für Gasinstallationen,
Heizungssysteme, Rohrreparaturen und 24/7-Notdienst in Wien.
Wir sind in 60 Minuten bei Ihnen.

[Two CTA buttons, horizontal, gap-4]
PRIMARY:  "Kostenloses Angebot"  →  bg-[#E63946], white text, rounded-full, px-8 py-4, large
SECONDARY: "📞 Jetzt anrufen (24/7)"  →  border-2 border-white/50, white text, ghost, rounded-full
```

**Floating emergency badge — top-right corner:**
```
[pill badge, bg-[#E63946] shadow-lg, animate-pulse, rounded-full]
🔴 NOTDIENST AKTIV — 24/7
[below, JetBrains Mono, white/80, 0.7rem]
Anfahrt in Ø 60 Minuten
```

**Trust strip — bottom of hero, full width, frosted glass bar:**
```
[bg-white/10 backdrop-blur-sm, border-t border-white/15, py-4]
✓ Lizenzierter Gasbetrieb     ✓ 15+ Jahre Erfahrung     ✓ Kostenlose Inspektion     ✓ 500+ Projekte Wien
```

**Animation:** Staggered entrance: `y: 50 → 0, opacity: 0 → 1`, stagger `0.1s`, ease `power3.out`. Emergency badge pulses continuously.

---

### C. TRUST STRIP — "Die Zahlen sprechen"

Full-width `bg-[#0D1B2A]` bar, `py-12`.

**Content (flex row, gap-12, centered, responsive wrap):**

```
[JetBrains Mono, gold]    [Barlow Condensed 700, white, 3rem]    [Source Sans 3, white/55, 0.9rem]
SEIT                       500+                                    Projekte in Wien
2009                       ────
                           60 Min                                  Ø Anfahrtszeit Notdienst
                           ────
                           98%                                     Kundenzufriedenheit
                           ────
                           100%                                    Lizenziert & zertifiziert
```

**Partner/Certification logos below divider:**
```
[border-t border-white/10 mt-8 pt-8, flex row, gap-10, opacity-60]
[ÖVGW Zertifikat badge placeholder]    [Vogel-Noot Partner]    [MS Toshiba Partner]    [WKO Mitglied]
```

**Animation:** Count-up numbers on scroll entry via ScrollTrigger.

---

### D. SERVICES — "Unsere Leistungen"

Section headline:
```
[JetBrains Mono, gold, 0.7rem tracking-widest uppercase]  LEISTUNGEN
[Barlow Condensed 700, charcoal, clamp(2rem,4vw,3.5rem)]  Alles aus einer Hand.
[Playfair Display Italic, steel, 1.8rem]  Schnell. Sauber. Zuverlässig.
```

**4-card grid (2x2 desktop, 1 col mobile):**

---

**Card 1 — Gas Pipeline Repair**
```
[Card: bg-white rounded-[1.5rem] p-8 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all]
[Icon: 🔧 or SVG flame/pipe icon, bg-[#E63946]/10, rounded-xl, p-4, color: #E63946]
[Barlow Condensed 700, charcoal, 1.4rem]  Gasinstallation & Reparatur
[Source Sans 3 400, charcoal/65, 0.95rem, leading-relaxed]
  Dichtheitsprüfung, Rohrtausch und Neuinstallationen — alle Arbeiten
  nach ÖVGW-Norm, mit Abnahmeprotokoll. Auch BCG 2000 Sanierung
  ohne Aufgrabung.
[Special highlight pill: bg-[#F4A300]/15 text-[#F4A300], rounded-full, px-3 py-1, 0.8rem]
  ⭐ BCG 2000 — kein Aufbruch nötig
[CTA link: text-[#E63946] font-600, "Mehr erfahren →"]
```

**Card 2 — Heating Systems**
```
[Icon: 🔥 or SVG boiler icon, bg-[#F4A300]/10, rounded-xl, p-4, color: #F4A300]
[Barlow Condensed 700, charcoal, 1.4rem]  Heizungsanlagen & Kessel
[Source Sans 3 400, charcoal/65, 0.95rem]
  Gasthermen, Zentralheizungen und Kesseltausch — Installation,
  Wartung und Reparatur aller gängigen Fabrikate.
  Jahreswartungsverträge verfügbar.
[Pill: "Vogel-Noot Partner · MS Toshiba"]
[CTA: text-[#E63946], "Mehr erfahren →"]
```

**Card 3 — Drain Cleaning**
```
[Icon: 💧 SVG drain icon, bg-[#1E3A5F]/10, color: #1E3A5F]
[Barlow Condensed 700, charcoal, 1.4rem]  Kanalreinigung & Rohrreparatur
[Source Sans 3 400, charcoal/65, 0.95rem]
  Verstopfte Abflüsse, Rohrbrüche und Kanalinspektion.
  Kupfer-, Edelstahl- und Kunststoffrohre — von der Wasseruhr
  bis zum Hahn.
[Pill: "Sofort-Einsatz möglich"]
[CTA: "Mehr erfahren →"]
```

**Card 4 — 24/7 Emergency**
```
[Card: bg-[#E63946] rounded-[1.5rem] p-8 text-white]  ← HIGHLIGHTED
[Icon: 🚨 emergency icon, bg-white/15, rounded-xl]
[Barlow Condensed 700, white, 1.4rem]  24/7 Notdienst
[Source Sans 3 400, white/80, 0.95rem]
  Gasgeruch? Rohrbruch? Heizung ausgefallen? Wir sind
  24 Stunden, 7 Tage die Woche erreichbar — und in
  60 Minuten bei Ihnen in Wien.
[Large CTA button: bg-white text-[#E63946] rounded-full px-6 py-3 font-700]
  📞 Jetzt anrufen
[below: JetBrains Mono, white/60, 0.75rem] +43 1 920 32 35
```

---

### E. BCG 2000 HIGHLIGHT — "Die Alleinstellung"

Full-width section. `bg-[#0D1B2A]`. Split layout: left text, right visual.

```
[LEFT COLUMN]
[JetBrains Mono, gold, 0.7rem uppercase tracking-widest]  EXKLUSIVES VERFAHREN

[Barlow Condensed 700, white, clamp(2rem,4vw,3.2rem)]
BCG 2000 —
Gasleitungen sanieren
ohne Aufgrabung.

[Playfair Display Italic, white/70, 1.5rem]
Schneller. Sauberer. Günstiger.

[Source Sans 3 400, white/60, 1rem, leading-relaxed, max-width: 500px]
Das BCG 2000-Verfahren dichtet und saniert Gasleitungen
vollständig, ohne Mauern aufzubrechen oder Böden
aufzugraben. Keine Baustelle. Kein Staub. Minimale
Beeinträchtigung.

[3 benefit rows, JetBrains Mono white/80, with gold checkmark icons]
✓ Kein Aufbruch von Böden oder Wänden
✓ Fertig in einem Tag
✓ Zertifiziert nach ÖVGW-Normen
✓ Bis zu 40% günstiger als konventionelle Sanierung

[CTA: bg-[#F4A300] text-[#0D1B2A] rounded-full px-8 py-4]
  BCG 2000 anfragen

[RIGHT COLUMN]
[Unsplash image: gas pipe industrial equipment close-up, rounded-[2rem]]
[Floating badge bottom-left: bg-[#F4A300] rounded-full px-4 py-2]
[JetBrains Mono, charcoal, 0.8rem] "Tag 1 abgeschlossen ✓"
```

**Animation:** Left column slides from left, right image from right on scroll.

---

### F. PROCESS — "So einfach geht's"

`bg-[#F0F4F8]`. Section headline:
```
[JetBrains Mono, gold, 0.7rem uppercase]  IN 3 SCHRITTEN ZUM ERGEBNIS
[Barlow Condensed 700, charcoal, 2.5rem]  Einfach. Transparent. Fertig.
```

**3-step horizontal flow (connected with dashed line on desktop):**

```
STEP 1                          STEP 2                          STEP 3
[circle: bg-[#E63946] text-white, "01"]    [circle: bg-[#F4A300], "02"]    [circle: bg-[#0D1B2A], "03"]
[Barlow Condensed 700, 1.3rem]   Kontakt aufnehmen    Wir besichtigen    Wir reparieren
[Source Sans 3, charcoal/65]
Rufen Sie an oder             Unser Techniker kommt     Schnelle, saubere
füllen Sie das Formular       zur kostenlosen            Arbeit — mit
aus — 24/7 erreichbar.        Erstinspektion zu Ihnen.  Abnahmeprotokoll.
```

**Between steps:** dashed line `border-t-2 border-dashed border-[#D4DCE6]` on desktop.

**Below steps:**
```
[centered, Source Sans 3 600, charcoal/60, 1rem]
⚡ Notfälle: Schritt 2 und 3 noch am selben Tag.
```

---

### G. LEAD FORM — "Angebot anfordern"

Full-width section. `bg-white`. Two-column split.

**Left — form:**
```
[JetBrains Mono, gold, 0.7rem uppercase]  KOSTENLOSE ANFRAGE
[Barlow Condensed 700, charcoal, 2.2rem]  Jetzt Angebot anfordern.

[Form fields, Source Sans 3, rounded-[0.75rem] inputs with border-[#D4DCE6]]
Name:          [text input]
Telefon:       [tel input]   ← required, prominent
E-Mail:        [email input]
Leistung:      [select dropdown]
               Options: Gasinstallation · Heizung/Kessel · Kanalreinigung ·
                        BCG 2000 · Notdienst · Rohrreparatur · Sonstiges
Nachricht:     [textarea, optional, 3 rows]

[Submit: bg-[#E63946] text-white rounded-full px-8 py-4 w-full font-700 text-lg]
  Kostenlose Beratung anfordern
[below: Source Sans 3, charcoal/45, 0.85rem]
  ✓ Kein Verkaufsdruck · ✓ Kostenlose Erstinspektion · ✓ Antwort in < 4 Stunden
```

**Right — urgency sidebar:**
```
[bg-[#0D1B2A] rounded-[2rem] p-10 text-white]

[pulsing dot bg-[#2DC653] + JetBrains Mono, success green]
● NOTDIENST AKTIV — 24/7

[Barlow Condensed 700, white, 1.6rem]
Lieber sofort anrufen?

[Large phone button: bg-[#E63946] rounded-full px-6 py-4 w-full text-center]
📞 +43 1 920 32 35

[Source Sans 3, white/60, 0.9rem, mt-2]
+43 699 19 20 30 32

[divider border-white/10 my-6]

[3 trust lines]
✓ In Ø 60 Min. vor Ort
✓ Zertifizierter Fachbetrieb
✓ Transparente Preise

[JetBrains Mono, gold/60, 0.75rem, mt-6]
Mo–So: 00:00 – 24:00
Büro: Mo–Fr 08:00–18:00
```

---

### H. ABOUT — "Das Unternehmen"

`bg-[#0D1B2A]`. Two-column layout.

**Left — image:**
```
[Danube wave logo large, centered in column, or real team photo from existing site]
[Below logo: bg-[#F4A300] rounded-[1rem] px-6 py-3 inline-block]
[JetBrains Mono, charcoal, 0.85rem]
"Installationen & Real Estate Development GmbH"
[Danube wordmark: white, Barlow Condensed 700, 2rem]
```

**Right — story:**
```
[JetBrains Mono, gold, 0.7rem uppercase tracking-widest]  ÜBER UNS

[Barlow Condensed 700, white, clamp(2rem,3.5vw,2.8rem)]
Wiener Handwerk.
Verlässlich seit 2009.

[Playfair Display Italic, white/70, 1.4rem]
Ihr Partner für Gas, Heizung und Rohre.

[Source Sans 3 400, white/60, 1rem, leading-relaxed, max-width: 520px]
Danube GmbH ist ein lizenzierter Installationsbetrieb mit Sitz im
9. Bezirk Wien. Seit über 15 Jahren betreuen wir Privatpersonen,
Hausverwaltungen und Immobilienentwickler in der gesamten
Wiener Stadtregion — mit Qualität, Transparenz und echter
Verlässlichkeit.

[3 trust lines, Source Sans 3 600, white/80, with gold checkmarks]
✓ Eigene Techniker — keine Subunternehmer
✓ ÖVGW-Zertifiziert · WKO-Mitglied
✓ Partner: Vogel-Noot · MS Toshiba
```

---

### I. GALLERY — "Unsere Arbeiten"

`bg-[#F0F4F8]`. Section headline:
```
[JetBrains Mono, gold]  BILDERGALERIE
[Barlow Condensed 700, charcoal, 2.5rem]  Vorher & Nachher.
[Playfair Display Italic, steel, 1.6rem]  Echte Projekte. Echte Ergebnisse.
```

**Tab navigation:**
```
[pill tabs: rounded-full, bg-[#0D1B2A] for active, bg-white border for inactive]
Alle  |  Heizung  |  Gasinstallation  |  Kanalreinigung  |  Renovierung
```

**Gallery grid — 3 columns desktop, 2 tablet, 1 mobile:**
Each card:
```
[rounded-[1.5rem] overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-2]
[Image: full width, aspect-[4/3], Unsplash based on tab category]
[bg-white p-5]
[Barlow Condensed 700, charcoal, 1.1rem]  Gasleitung Sanierung · 1090 Wien
[Source Sans 3, charcoal/60, 0.85rem]  BCG 2000-Verfahren — Fertigstellung in 1 Tag
[bottom row: JetBrains Mono, success green, 0.75rem] ✓ Abgenommen
```

Named gallery categories from existing site: Eröffnungsfeier · Linke Wienzeile · Währingasse · Stubenring · Before/Afterwards

---

### J. TESTIMONIALS — "Was unsere Kunden sagen"

`bg-white`. 3-card horizontal snap-scroll mobile, grid desktop.

Section headline:
```
[Barlow Condensed 700, charcoal, 2.5rem]  Kundenstimmen.
[Playfair Display Italic, steel, 1.4rem]  Echte Erfahrungen aus Wien.
```

Each card: `bg-[#F0F4F8] rounded-[2rem] p-8`

```
[large gold quote mark, Playfair Display, 5rem, opacity:0.25]

[Source Sans 3 400, charcoal, 1rem, italic, leading-relaxed]
"Gasgeruch am Sonntagabend — Danube war innerhalb von 40 Minuten
 da. Professionell, sauber, und der Preis war fair. Klare
 Empfehlung!"

[bottom row: flex align-center gap-3]
[circle avatar: initials, bg-[#1E3A5F], white text]
[Barlow Condensed 700, charcoal, 0.95rem] Thomas R. · Wien 1180
[JetBrains Mono, gold, 0.75rem] ★★★★★ GOOGLE REZENSION
```

3 testimonials covering: Notdienst Gas · Heizungstausch · Rohrreparatur.

**Animation:** Cards animate in with stagger from left on scroll.

---

### K. LOCATION & CONTACT — "Unser Standort"

`bg-[#0D1B2A]`. Two-column: left contact info, right embedded map placeholder.

**Left:**
```
[JetBrains Mono, gold, 0.7rem uppercase]  KONTAKT & STANDORT

[Barlow Condensed 700, white, 2.2rem]  Finden Sie uns.

[contact grid, Source Sans 3, white/70, gap-6]
📍  Prochàskagasse 11, 1090 Wien
📞  +43 1 920 32 35
📱  +43 699 19 20 30 32
✉️  office@danubegmbh.at

[Hours block, JetBrains Mono, white/60, 0.85rem]
Büro:        Mo – Fr  08:00 – 18:00
Notdienst:   Mo – So  00:00 – 24:00

[Google Maps CTA: bg-[#F4A300] text-charcoal rounded-full px-6 py-3 mt-4]
In Google Maps öffnen
```

**Right:**
```
[div: rounded-[2rem] overflow-hidden, aspect-[4/3]]
[Google Maps iframe embed — 1090 Vienna, Prochaskagasse 11]
OR placeholder: bg-[#1E3A5F] with "📍 Karte lädt..." text
```

---

### L. FINAL CTA — "Kein Problem wartet gerne"

Full-width section. Background Unsplash: `vienna rooftop city night`. Overlay: `from-[#0D1B2A]/95 via-[#0D1B2A]/85 to-[#0D1B2A]/70`.

```
[pulsing badge: bg-[#E63946] rounded-full px-4 py-2]
🔴 24/7 NOTDIENST AKTIV

[Barlow Condensed 800, white, clamp(2.5rem,5vw,4.5rem), text-center]
Rohrbruch? Gasgeruch?
Heizung ausgefallen?

[Playfair Display Italic, white/75, clamp(1.5rem,2.5vw,2.2rem), text-center]
Wir sind in 60 Minuten bei Ihnen.

[Source Sans 3 400, white/55, 1rem, text-center]
Lizenziert · Transparent · Sofort

[Two CTAs, centered, gap-4]
PRIMARY: "📞 Jetzt anrufen" → bg-[#E63946], white, rounded-full, large px-10 py-5
SECONDARY: "Angebot anfordern" → border-2 border-white/40, white, ghost, rounded-full

[JetBrains Mono, gold/50, 0.75rem, text-center, mt-6]
⚡ Ø Antwortzeit: unter 5 Minuten telefonisch
```

---

### M. FOOTER — "Das Fundament"

`bg-[#080F18]`. Grid: 4 columns desktop, 2 tablet, 1 mobile.

**Col 1 — Brand:**
```
[Danube wave logo, white version]
[Barlow Condensed 700, white, 1.6rem] DANUBE
[Source Sans 3, white/45, 0.9rem, max-width: 220px]
Installationen & Real Estate Development GmbH
Wien, Österreich

[pulsing dot + JetBrains Mono, success green, 0.8rem]
● Notdienst aktiv
```

**Col 2 — Leistungen:**
```
[Barlow Condensed 700, white, 1rem, uppercase, mb-4] LEISTUNGEN
[Source Sans 3, white/55, 0.9rem, links, gap-2]
Gasinstallation
Heizungsanlagen
BCG 2000 Verfahren
Kanalreinigung
24/7 Notdienst
Rohrreparatur
```

**Col 3 — Unternehmen:**
```
[Barlow Condensed 700, white, 1rem, uppercase, mb-4] UNTERNEHMEN
Über uns
Projekte & Galerie
Partner
Karriere
Kontakt
```

**Col 4 — Kontakt:**
```
[Barlow Condensed 700, white, 1rem, uppercase, mb-4] KONTAKT
📍 Prochàskagasse 11, 1090 Wien
📞 +43 1 920 32 35
📱 +43 699 19 20 30 32
✉️ office@danubegmbh.at

[Partner logos row: Vogel-Noot · MS Toshiba, opacity-50]
```

**Bottom bar:** `border-t border-white/8 mt-12 pt-6`
```
[flex, justify-between, wrap]
[Source Sans 3, white/35, 0.85rem] © 2025 Danube Installationen & Real Estate Development GmbH
[links: white/35] Impressum · Datenschutzerklärung · AGB
```

---

## Technical Stack

| Concern | Choice |
|---|---|
| Framework | React 19 + Vite |
| Styling | Tailwind CSS v3.4 |
| Animation | GSAP 3 + ScrollTrigger |
| Icons | Lucide React + custom SVGs |
| Fonts | Google Fonts (`<link>` in index.html): Barlow Condensed · Playfair Display · Source Sans 3 · JetBrains Mono |
| Images | Unsplash real URLs (keywords above) + existing Danube logo assets |
| Lead form | React state — `mailto:office@danubegmbh.at` fallback or Formspree endpoint |
| Maps | Google Maps iframe embed — Prochaskagasse 11, 1090 Vienna |
| File structure | Single `App.jsx` if <600 lines; split into `components/` otherwise |

### GSAP Animation Rules
- ALL animations inside `gsap.context()` in `useEffect`. Cleanup: `return ctx.revert()`
- Default ease: `power3.out` entrance · `power2.inOut` transitions
- Stagger: `0.08s` text · `0.15s` cards
- ScrollTrigger: `start: "top 80%"` default trigger
- Emergency badge: constant `scale` pulse via CSS `@keyframes` (no GSAP)

### Conversion Optimization Rules
- Phone number visible within 1 viewport scroll at all times (sticky header)
- Emergency card always uses `#E63946` — hardcoded urgency color
- Lead form above the fold on mobile if user taps "Angebot" CTA
- Google PageSpeed target: 90+ (lazy-load all images below fold)
- Open Graph tags: "Gas Notdienst Wien 24/7 — Danube GmbH"

### SEO Keyword Targets
- Primary: "Gasinstallateur Wien", "Gas Notdienst Wien", "Rohrreparatur Wien"
- Secondary: "Heizungsinstallation Wien", "Kanalreinigung Wien", "BCG 2000 Wien"
- Long-tail: "Gasleck Wien 24 Stunden", "Heizung reparieren Wien 9. Bezirk"

### Micro-Interaction Rules
- Buttons: `scale(1.03)` hover, `transition: all 0.3s ease`, sliding bg `<span>` overlay on primary
- Cards: `translateY(-8px)` hover lift, `transition: all 0.35s ease`
- Phone CTA: `animate-bounce` on mobile for 3 loops on page load, then stop
- Emergency badge: `animate-pulse` continuous

### Responsive Rules
- Mobile: stack all columns, `py-[72px]` sections, hero font `clamp(2.2rem,8vw,3.2rem)`
- Navbar mobile: hamburger → full-screen dark overlay, phone pinned bottom
- Service cards: 2-col tablet, 1-col mobile (emergency card always last, full-width)
- Lead form: stacked on mobile (form on top, urgency sidebar below)
- Gallery: 2-col tablet, 1-col mobile with swipe tabs

---

## Build Sequence

1. Map design tokens → CSS variables in `index.css`
2. Load Google Fonts in `index.html`
3. Add noise overlay SVG filter globally in `index.css`
4. Build `Navbar` (sticky, phone-first, scroll-morph)
5. Build `Hero` with Unsplash image + pulsing emergency badge + GSAP stagger
6. Build `TrustStrip` with count-up animations
7. Build `Services` — 4 cards including highlighted emergency card
8. Build `BCG2000Highlight` — full-width dark split section
9. Build `Process` — 3-step horizontal with dashed connector
10. Build `LeadForm` — split layout with contact form + urgency sidebar
11. Build `About` — dark section with logo/team + story
12. Build `Gallery` — tabbed grid with hover effects
13. Build `Testimonials` — snap-scroll cards
14. Build `Location` — contact grid + Google Maps embed
15. Build `FinalCTA` — full-bleed with pulsing emergency badge
16. Build `Footer` — 4-column + bottom bar
17. Wire all ScrollTrigger animations + count-up numbers
18. Verify form `mailto:` fallback, map embed, phone links `tel:`
19. Test mobile-first: all CTAs tappable, phone sticky

**Zero placeholders. Every section ships complete.**

---

## Conversion Checklist

| Element | Placement | Priority |
|---|---|---|
| Phone number (clickable) | Navbar · Hero · Form sidebar · Final CTA · Footer | 🔴 Critical |
| "24/7 Notdienst" badge | Navbar · Hero · Final CTA · Footer | 🔴 Critical |
| Free inspection offer | Hero subtext · Form · Process | 🟠 High |
| BCG 2000 differentiator | Services card · Dedicated section | 🟠 High |
| Trust numbers (500+ / 98%) | Trust strip · About | 🟡 Medium |
| Certification logos | Trust strip · Footer | 🟡 Medium |
| Testimonials (real names) | Testimonials section | 🟡 Medium |
| Gallery (real project photos) | Gallery section | 🟡 Medium |
| Google Maps embed | Location section | 🟢 Standard |
| Social links | Footer | 🟢 Standard |
