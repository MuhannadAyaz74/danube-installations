/* ==============================================
   DANUBE GMBH — script.js
   Libraries: GSAP 3.12 + ScrollTrigger, Lenis
   ============================================== */

// ── 1. Lenis smooth scroll ──────────────────────
const lenis = new Lenis({
    duration: 1.25,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo out
    smooth: true,
});

// Sync Lenis RAF with GSAP ticker so ScrollTrigger stays accurate
gsap.ticker.add(time => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

// ── 2. Lucide icons ─────────────────────────────
lucide.createIcons();

// ── 3. Mobile menu ──────────────────────────────
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const closeMobileBtn = document.getElementById('close-menu-btn');
const mobileMenu    = document.getElementById('mobile-menu');
const mobileLinks   = document.querySelectorAll('.mobile-link');

function openMenu() {
    mobileMenu.style.transform = 'translateY(0)';
    document.body.style.overflow = 'hidden';
    lenis.stop();
}
function closeMenu() {
    mobileMenu.style.transform = 'translateY(-100%)';
    document.body.style.overflow = '';
    lenis.start();
}

mobileMenuBtn?.addEventListener('click', openMenu);
closeMobileBtn?.addEventListener('click', closeMenu);
mobileLinks.forEach(l => l.addEventListener('click', closeMenu));

// ── 4. Navbar morph on scroll ───────────────────
const navbar = document.getElementById('navbar');
ScrollTrigger.create({
    start: 'top -80px',
    onEnter:     () => navbar.classList.add('nav-scrolled'),
    onLeaveBack: () => navbar.classList.remove('nav-scrolled'),
});

// ── 5. GSAP global setup ────────────────────────
gsap.registerPlugin(ScrollTrigger);

const ease = {
    enter:  'power3.out',
    inout:  'power2.inOut',
    spring: 'back.out(1.4)',
};

// Default ScrollTrigger start
const ST_START = 'top 88%';

// ── 6. Hero entrance ────────────────────────────
gsap.fromTo('.hero-elem',
    { y: 55, opacity: 0, filter: 'blur(6px)' },
    {
        y: 0, opacity: 1, filter: 'blur(0px)',
        duration: 1.1,
        ease: ease.enter,
        stagger: 0.1,
        delay: 0.15,
        clearProps: 'filter',
    }
);

// Hero background subtle Ken-Burns zoom
gsap.fromTo('#hero-bg',
    { scale: 1.08 },
    { scale: 1, duration: 2.2, ease: 'power1.out' }
);

// Emergency badge slides in
gsap.fromTo('#hero-badge',
    { x: 50, opacity: 0 },
    { x: 0, opacity: 1, duration: 0.9, ease: ease.enter, delay: 0.7 }
);

// ── 7. Stat blocks ──────────────────────────────
gsap.fromTo('.stat-block',
    { y: 40, opacity: 0 },
    {
        y: 0, opacity: 1, duration: 0.75, ease: ease.enter, stagger: 0.12,
        scrollTrigger: { trigger: '.stat-block', start: ST_START },
    }
);

// Count-up numbers
document.querySelectorAll('.count-up').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    ScrollTrigger.create({
        trigger: el,
        start: ST_START,
        once: true,
        onEnter() {
            gsap.fromTo({ val: 0 }, { val: target },
                {
                    duration: 2,
                    ease: 'power1.inOut',
                    onUpdate() { el.textContent = Math.round(this.targets()[0].val); },
                    onComplete() { el.textContent = target; },
                }
            );
        },
    });
});

// ── 8. Generic scroll reveals ───────────────────
function scrollReveal(selector, extraVars = {}) {
    gsap.fromTo(selector,
        { y: 45, opacity: 0, ...extraVars.from },
        {
            y: 0, opacity: 1, duration: 0.85, ease: ease.enter,
            stagger: extraVars.stagger ?? 0,
            scrollTrigger: {
                trigger: selector,
                start: ST_START,
                ...extraVars.trigger,
            },
        }
    );
}

scrollReveal('.gs-reveal', { stagger: 0.08 });

// Slide left
gsap.utils.toArray('.gs-slide-left').forEach(el => {
    gsap.fromTo(el,
        { x: -70, opacity: 0 },
        {
            x: 0, opacity: 1, duration: 1.05, ease: ease.enter,
            scrollTrigger: { trigger: el, start: ST_START },
        }
    );
});

// Slide right
gsap.utils.toArray('.gs-slide-right').forEach(el => {
    gsap.fromTo(el,
        { x: 70, opacity: 0 },
        {
            x: 0, opacity: 1, duration: 1.05, ease: ease.enter,
            scrollTrigger: { trigger: el, start: ST_START },
        }
    );
});

// Slide up
gsap.utils.toArray('.gs-slide-up').forEach(el => {
    gsap.fromTo(el,
        { y: 70, opacity: 0 },
        {
            y: 0, opacity: 1, duration: 1, ease: ease.enter,
            scrollTrigger: { trigger: el, start: ST_START },
        }
    );
});

// ── 9. Service cards stagger ────────────────────
gsap.fromTo('.service-card',
    { y: 55, opacity: 0 },
    {
        y: 0, opacity: 1, duration: 0.8, ease: ease.enter, stagger: 0.14,
        scrollTrigger: { trigger: '.service-card', start: ST_START },
    }
);

// ── 10. Process steps ───────────────────────────
gsap.fromTo('.process-step',
    { y: 50, opacity: 0 },
    {
        y: 0, opacity: 1, duration: 0.85, ease: ease.spring, stagger: 0.22,
        scrollTrigger: { trigger: '.process-step', start: ST_START },
        onStart() {
            // Animate the connector line extending
            gsap.to('.process-line', {
                scaleX: 1, duration: 1.2, ease: ease.inout, delay: 0.25,
            });
        },
    }
);

// ── 11. Gallery items ───────────────────────────
gsap.fromTo('.gallery-item',
    { y: 50, opacity: 0 },
    {
        y: 0, opacity: 1, duration: 0.75, ease: ease.enter, stagger: 0.15,
        scrollTrigger: { trigger: '.gallery-item', start: ST_START },
    }
);

// ── 12. Testimonial cards ───────────────────────
gsap.fromTo('.testimonial-card',
    { y: 55, opacity: 0 },
    {
        y: 0, opacity: 1, duration: 0.8, ease: ease.enter, stagger: 0.18,
        scrollTrigger: { trigger: '.testimonial-card', start: ST_START },
    }
);

// ── 13. Gallery tabs ─────────────────────────────
const tabs = document.querySelectorAll('.gallery-tab');
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => {
            t.classList.remove('tab-active');
            t.classList.add('bg-white', 'border', 'border-mist', 'text-charcoal');
        });
        tab.classList.add('tab-active');
        tab.classList.remove('bg-white', 'border', 'border-mist', 'text-charcoal');
    });
});

// ── 14. Anchor scroll (hand off to Lenis) ────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            e.preventDefault();
            lenis.scrollTo(target, { offset: -80, duration: 1.4 });
            closeMenu(); // close mobile menu if open
        }
    });
});
