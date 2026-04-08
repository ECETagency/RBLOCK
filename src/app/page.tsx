"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
// Lenis is now in layout via SmoothScroll component

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(useGSAP);

/* ═══ SPARKLE ═══ */
function Sparkle({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg className={`sparkle inline-block ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z" fill="currentColor" />
    </svg>
  );
}

/* ═══ TYPEWRITER ═══ */
function useTypewriter(words: { text: string; color: string }[]) {
  const [display, setDisplay] = useState("");
  const [color, setColor] = useState(words[0]?.color || "#D4A853");
  const wordsRef = useRef(words);
  wordsRef.current = words;
  useEffect(() => {
    let wI = 0, cI = 0, del = false, t: ReturnType<typeof setTimeout>;
    function tick() {
      const w = wordsRef.current[wI];
      if (del) { cI--; setDisplay(w.text.substring(0, cI)); }
      else { cI++; setDisplay(w.text.substring(0, cI)); }
      setColor(w.color);
      if (!del && cI === w.text.length) { t = setTimeout(() => { del = true; tick(); }, 1800); return; }
      if (del && cI === 0) { del = false; wI = (wI + 1) % wordsRef.current.length; t = setTimeout(tick, 400); return; }
      t = setTimeout(tick, del ? 40 : 80);
    }
    t = setTimeout(tick, 600);
    return () => clearTimeout(t);
     
  }, []);
  return { display, color };
}

/* ═══ NAV — floating, hides on scroll down (ECET style) ═══ */
function FloatingNav() {
  const [visible, setVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const d = y - lastY.current;
      lastY.current = y;
      if (d > 8 && y > 80) setVisible(false);
      else if (d < -8) setVisible(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setVisible(true), 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); if (timer.current) clearTimeout(timer.current); };
  }, []);

  useEffect(() => { document.body.style.overflow = menuOpen ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [menuOpen]);

  const show = visible || menuOpen;

  return (
    <>
      {/* Logo — top left, floating */}
      <a href="/" className="fixed z-50" style={{
        top: "max(env(safe-area-inset-top, 16px), 16px)",
        left: "clamp(16px, 4vw, 32px)",
        opacity: show ? 1 : 0, transform: show ? "translateY(0)" : "translateY(-20px)",
        transition: "opacity 0.4s ease, transform 0.4s ease",
        pointerEvents: show ? "auto" : "none",
      }}>
        <Image src="/images/logos/logo.png" alt="Rblock 21" width={160} height={60} className="h-10 md:h-12 w-auto" loading="eager" />
      </a>

      {/* Hamburger — top right, floating */}
      <button className="fixed z-[100] flex flex-col gap-[5px] p-3 cursor-pointer bg-transparent border-none" style={{
        top: "max(env(safe-area-inset-top, 16px), 16px)",
        right: "clamp(16px, 4vw, 32px)",
        opacity: show ? 1 : 0, transform: show ? "translateY(0)" : "translateY(-20px)",
        transition: "opacity 0.4s ease, transform 0.4s ease",
        pointerEvents: show ? "auto" : "none",
      }} onClick={() => setMenuOpen(v => !v)} aria-label="Menu">
        <span className="block w-6 h-[1.5px] transition-all duration-300" style={{ background: "rgba(212,168,83,0.6)", transform: menuOpen ? "rotate(45deg) translateY(3.25px)" : "none" }} />
        <span className="block w-6 h-[1.5px] transition-all duration-300" style={{ background: "rgba(212,168,83,0.6)", opacity: menuOpen ? 0 : 1 }} />
        <span className="block w-6 h-[1.5px] transition-all duration-300" style={{ background: "rgba(212,168,83,0.6)", transform: menuOpen ? "rotate(-45deg) translateY(-3.25px)" : "none" }} />
      </button>

      {/* Fullscreen menu overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-[90] bg-void/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8" onClick={() => setMenuOpen(false)}>
          <a href="/" className="font-display text-3xl uppercase tracking-widest text-cream/60 hover:text-gold transition-colors">Sākums</a>
          <a href="/stils" className="font-display text-3xl uppercase tracking-widest text-cream/60 hover:text-gold transition-colors">Stils</a>
          <a href="/stasts" className="font-display text-3xl uppercase tracking-widest text-cream/60 hover:text-gold transition-colors">Stāsts</a>
          <a href="/kontakti" className="font-display text-3xl uppercase tracking-widest text-cream/60 hover:text-gold transition-colors">Kontakti</a>
          <div className="mt-8">
            <Image src="/images/logos/logo-glow.png" alt="Rblock 21" width={200} height={80} className="h-12 w-auto glow-gold" />
          </div>
        </div>
      )}
    </>
  );
}

/* ═══════════════════════════════════════
   HOMEPAGE
   ═══════════════════════════════════════ */
export default function Home() {
  const main = useRef<HTMLDivElement>(null);

  const twWords = [
    { text: "Rblock 21", color: "#D4A853" },
    { text: "Streetwear", color: "#7B6B3A" },
    { text: "Rajons", color: "#C5993D" },
    { text: "Madona", color: "#8B7530" },
  ];
  const { display, color } = useTypewriter(twWords);

  /* Lenis now handled globally in layout via SmoothScroll */

  /* GSAP ANIMATIONS */
  useGSAP(() => {
    // Scroll progress
    const bar = document.getElementById("scrollProgress");
    if (bar) gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 } });

    // Hero entrance
    const hTl = gsap.timeline({ delay: 0.5 });
    hTl.to("#heroTag", { opacity: 1, y: 0, duration: 0.6 }, 0.3);
    hTl.to("#heroBelow", { opacity: 1, y: 0, duration: 0.7 }, 1.2);

    // Manifesto lines
    const eases = ["power3.out", "elastic.out(1,0.4)", "back.out(1.7)", "power4.out", "elastic.out(1,0.5)"];
    document.querySelectorAll(".mani-line").forEach((l, i) => {
      gsap.to(l, { opacity: 1, x: 0, duration: 0.9, ease: eases[i % eases.length],
        scrollTrigger: { trigger: l, start: "top 85%", toggleActions: "play none none none" } });
    });

    // Product sections
    document.querySelectorAll(".prod-section").forEach((s, i) => {
      const img = s.querySelector(".prod-img");
      const txt = s.querySelector(".prod-text");
      if (img) {
        gsap.to(img, { opacity: 1, y: 0, rotation: 0, duration: 1, ease: ["power3.out", "elastic.out(1,0.4)", "back.out(1.5)"][i % 3],
          scrollTrigger: { trigger: s, start: "top 75%", toggleActions: "play none none none" } });
        gsap.to(img, { yPercent: -15, ease: "none", scrollTrigger: { trigger: s, start: "top bottom", end: "bottom top", scrub: true } });
      }
      if (txt) gsap.to(txt, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", delay: 0.2,
        scrollTrigger: { trigger: s, start: "top 70%", toggleActions: "play none none none" } });
    });

    // Lifestyle
    gsap.to("#lifeImg", { yPercent: -12, ease: "none", scrollTrigger: { trigger: "#lifestyle", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.to("#lifeGlass", { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: "#lifestyle", start: "top 60%", toggleActions: "play none none none" } });

    // Funny lines
    document.querySelectorAll(".funny-line").forEach((l, i) => {
      gsap.to(l, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", delay: i * 0.12,
        scrollTrigger: { trigger: l, start: "top 85%", toggleActions: "play none none none" } });
    });

    // Values
    document.querySelectorAll(".val-row").forEach((r, i) => {
      gsap.to(r, { opacity: 1, x: 0, duration: 0.7, ease: "power2.out", delay: i * 0.1,
        scrollTrigger: { trigger: r, start: "top 85%", toggleActions: "play none none none" } });
    });

    // Parallax products floating into sections
    // Basketball slides in from right in manifesto section
    gsap.fromTo("#plxBall", { x: 100, opacity: 0 }, {
      x: 0, opacity: 0.7, duration: 1, ease: "power2.out",
      scrollTrigger: { trigger: "#plxBall", start: "top 85%", toggleActions: "play none none none" },
    });
    gsap.to("#plxBall", { yPercent: -40, rotation: 15, ease: "none",
      scrollTrigger: { trigger: "#plxBall", start: "top bottom", end: "bottom top", scrub: true } });

    // Cap slides in from left in funny section
    gsap.fromTo("#plxCap", { x: -100, opacity: 0 }, {
      x: 0, opacity: 0.6, duration: 1, ease: "power2.out",
      scrollTrigger: { trigger: "#plxCap", start: "top 85%", toggleActions: "play none none none" },
    });
    gsap.to("#plxCap", { yPercent: -30, rotation: -10, ease: "none",
      scrollTrigger: { trigger: "#plxCap", start: "top bottom", end: "bottom top", scrub: true } });

    // CTA
    gsap.to("#ctaTitle", { opacity: 1, y: 0, duration: 0.8, ease: "power4.out", scrollTrigger: { trigger: "#ctaSection", start: "top 65%", toggleActions: "play none none none" } });
    gsap.to("#ctaSub", { opacity: 1, duration: 0.5, delay: 0.2, scrollTrigger: { trigger: "#ctaSection", start: "top 60%", toggleActions: "play none none none" } });

  }, { scope: main });

  return (
    <div ref={main}>

        {/* ═══════════════════════════════════════
            1. VIDEO HERO — clean, no floating products
            ═══════════════════════════════════════ */}
        <section id="hero" className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-[0.45] brightness-[0.45] contrast-125 saturate-[0.8]">
            <source src="https://assets.mixkit.co/videos/744/744-1080.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 z-[1] bg-gradient-to-b from-void/40 via-void/15 to-void" />

          <div className="relative z-[5] text-center px-6 max-w-3xl">
            <p id="heroTag" className="text-[0.55rem] md:text-[0.6rem] font-extralight tracking-[0.5em] uppercase text-gold/50 mb-6 opacity-0 translate-y-2">
              Ielu Basketbols <Sparkle size={8} className="text-gold/40 mx-1" /> Madona, Latvija
            </p>

            {/* Typewriter */}
            <div className="h-[2.5rem] md:h-[3rem] flex items-center justify-center">
              <span className="font-display text-[1.5rem] md:text-[2rem] uppercase tracking-wider" style={{ color }}>{display}</span>
              <span className="cursor-blink inline-block w-[2px] h-[1.8rem] md:h-[2.2rem] bg-gold ml-1" />
            </div>

            {/* Logo */}
            <div className="mt-8 flex justify-center">
              <Image src="/images/logos/logo-glow.png" alt="Rblock 21" width={500} height={200} className="h-24 md:h-36 w-auto glow-gold-strong" loading="eager" />
            </div>

            <div id="heroBelow" className="mt-8 opacity-0 translate-y-4">
              <p className="text-[0.85rem] md:text-base font-extralight text-cream/40 max-w-md mx-auto leading-relaxed">
                No Madonas. Nav jēgas skaidrot — vienkārši uzvelc. <Sparkle size={10} className="text-gold/40" />
              </p>
              <div className="flex gap-3 justify-center mt-6">
                <button className="text-[0.7rem] font-semibold tracking-[0.1em] uppercase text-void bg-gold px-6 py-3 hover:bg-cream transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(212,168,83,0.3)]">
                  Iečeko Šito
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            2. MANIFESTO — creative typography
            ═══════════════════════════════════════ */}
        <section className="py-24 md:py-36 px-6 md:px-16 overflow-hidden relative">
          {/* Basketball floats in from the right in this section */}
          <div id="plxBall" className="absolute top-[10%] right-[-5%] md:right-[2%] w-[150px] md:w-[220px] opacity-0 pointer-events-none z-[1]">
            <Image src="/images/products/basketball-dark.png" alt="" width={500} height={500} className="w-full" />
          </div>
          <div className="max-w-5xl mx-auto flex flex-col gap-2 md:gap-3">
            <div className="mani-line flex items-baseline gap-2 md:gap-3 flex-wrap opacity-0 -translate-x-10">
              <span className="font-display text-[2rem] md:text-[3.5rem] uppercase leading-none">Mēs</span>
              <span className="text-[0.75rem] md:text-[1rem] font-extralight text-cream/25 tracking-widest uppercase">neradām tikai</span>
            </div>
            <div className="mani-line opacity-0 -translate-x-10">
              <span className="font-display text-[2rem] md:text-[3.5rem] uppercase leading-none text-outline-gold">Apģērbu</span>
            </div>
            <div className="mani-line flex items-baseline gap-2 md:gap-3 flex-wrap opacity-0 -translate-x-10">
              <span className="text-[0.75rem] md:text-[1rem] font-extralight text-cream/25 tracking-widest uppercase">mēs radām</span>
              <span className="font-display text-[2rem] md:text-[3.5rem] uppercase leading-none text-gold">Kultūru</span>
              <Sparkle size={16} className="text-gold/40" />
            </div>
            <div className="mani-line flex items-baseline gap-2 md:gap-3 opacity-0 -translate-x-10">
              <span className="font-display text-[2rem] md:text-[3.5rem] uppercase leading-none">No</span>
              <span className="font-display text-[2rem] md:text-[3.5rem] uppercase leading-none text-outline">Rajona</span>
            </div>
            <div className="mani-line flex items-baseline gap-2 md:gap-3 flex-wrap opacity-0 -translate-x-10">
              <span className="text-[0.75rem] md:text-[1rem] font-extralight text-cream/25 tracking-widest uppercase">visai</span>
              <span className="font-display text-[2rem] md:text-[3.5rem] uppercase leading-none text-shimmer">Pasaulei</span>
            </div>
          </div>
        </section>

        <div className="gold-line" />

        {/* ═══════════════════════════════════════
            BASKETBALL HOOP TRANSITION — SVG circle
            ═══════════════════════════════════════ */}
        <div className="flex justify-center py-12 relative">
          <svg width="80" height="80" viewBox="0 0 80 80" className="text-gold/20">
            <circle cx="40" cy="40" r="35" stroke="currentColor" strokeWidth="2" fill="none" />
            <circle cx="40" cy="40" r="28" stroke="currentColor" strokeWidth="0.5" fill="none" strokeDasharray="4 4" />
          </svg>
        </div>

        {/* ═══════════════════════════════════════
            3. HOODIE — transparent PNG, dramatic reveal
            ═══════════════════════════════════════ */}
        <section className="prod-section py-16 md:py-24 px-6 md:px-16 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 max-w-5xl mx-auto items-center">
            <div className="prod-img flex justify-center relative opacity-0 translate-y-12 -rotate-3">
              <div className="absolute w-[300px] h-[300px] rounded-full bg-[radial-gradient(circle,rgba(212,168,83,0.06)_0%,transparent_70%)]" />
              <Image src="/images/products/hoodie.png" alt="Rblock 21 Hoodie" width={700} height={900} loading="eager"
                className="max-w-[280px] md:max-w-[380px] w-full drop-shadow-[0_30px_70px_rgba(0,0,0,0.5)]" />
            </div>
            <div className="prod-text opacity-0 translate-y-8">
              <p className="text-[0.55rem] font-light tracking-[0.5em] uppercase text-gold/50">Kapučjaka</p>
              <h3 className="font-display text-[1.8rem] md:text-[2.5rem] uppercase mt-1">Court<br />Hoodie</h3>
              <p className="text-[0.85rem] md:text-base font-extralight text-cream/35 leading-relaxed mt-3 max-w-md">
                Uzvelc un ej. Viss. 400gsm organiskā kokvilna, biezs flīsa oderis. Izšūts Rblock 21 logo. Oversized — jo vienmēr izskatās labāk.
              </p>
              <p className="text-cream/50 text-sm mt-4 font-light">Beidz būt viduvējs. <Sparkle size={10} className="text-gold/30" /></p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            T-SHIRT — second product, reversed layout
            ═══════════════════════════════════════ */}
        <section className="prod-section py-16 md:py-24 px-6 md:px-16 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 max-w-5xl mx-auto items-center">
            <div className="prod-text opacity-0 translate-y-8 md:order-1">
              <p className="text-[0.55rem] font-light tracking-[0.5em] uppercase text-gold/50">T-krekls</p>
              <h3 className="font-display text-[1.8rem] md:text-[2.5rem] uppercase mt-1">Street<br />Tee</h3>
              <p className="text-[0.85rem] md:text-base font-extralight text-cream/35 leading-relaxed mt-3 max-w-md">
                240gsm kokvilna ar zelta Rblock 21 apdruku. Oversized. Dubults stiegrojums. Vienkārši uzvelc un ej — nekā liekā.
              </p>
              <p className="text-cream/50 text-sm mt-4 font-light">Get some grip. <Sparkle size={10} className="text-gold/30" /></p>
            </div>
            <div className="prod-img flex justify-center relative opacity-0 translate-y-12 rotate-2 md:order-2">
              <div className="absolute w-[280px] h-[280px] rounded-full bg-[radial-gradient(circle,rgba(212,168,83,0.05)_0%,transparent_70%)]" />
              <Image src="/images/products/tshirt.png" alt="Rblock 21 T-shirt" width={600} height={800}
                className="max-w-[250px] md:max-w-[340px] w-full drop-shadow-[0_25px_60px_rgba(0,0,0,0.5)]" />
            </div>
          </div>
        </section>

        <div className="gold-line" />

        {/* ═══════════════════════════════════════
            4. FUNNY / ATTITUDE — brand personality
            ═══════════════════════════════════════ */}
        <section className="py-24 md:py-36 px-6 md:px-16 overflow-hidden relative">
          {/* Cap floats in from the left in this section */}
          <div id="plxCap" className="absolute top-[15%] left-[-5%] md:left-[3%] w-[120px] md:w-[180px] opacity-0 pointer-events-none z-[1]">
            <Image src="/images/products/cap-dark.png" alt="" width={400} height={400} className="w-full" />
          </div>
          <div className="max-w-2xl mx-auto space-y-10">
            <div className="funny-line opacity-0 translate-y-5 text-center">
              <p className="font-display text-[1.3rem] md:text-[2rem] uppercase tracking-wide text-cream/70">
                Kāpēc nēsāt kaut ko citu? <Sparkle size={12} className="text-gold/40" />
              </p>
            </div>
            <div className="funny-line opacity-0 translate-y-5 text-center">
              <p className="text-[0.85rem] md:text-base font-extralight text-cream/30 leading-relaxed max-w-lg mx-auto">
                Nopietni. Paskatās skapī. Kas tur ir? Kaut kāds vecs hoodie no lielveikala? Nē, brāl. Tu esi labāks par to.
              </p>
            </div>
            <div className="funny-line opacity-0 translate-y-5 text-center">
              <p className="font-display text-[1.5rem] md:text-[2.5rem] uppercase text-gold leading-none">
                Uzvelc Rblock.
              </p>
            </div>
            <div className="funny-line opacity-0 translate-y-5 text-center">
              <p className="font-display text-[1.5rem] md:text-[2.5rem] uppercase text-outline-gold leading-none">
                Esi Boss.
              </p>
            </div>
            <div className="funny-line opacity-0 translate-y-5 text-center">
              <p className="text-[0.8rem] md:text-[0.9rem] font-extralight text-cream/25 tracking-wider">
                (Pārējie jautās kur dabūji. Tu vienkārši smaidīsi.) <Sparkle size={10} className="text-gold/25" />
              </p>
            </div>
            <div className="funny-line opacity-0 translate-y-5 text-center">
              <p className="text-[0.85rem] md:text-base font-light text-cream/40 mt-4">
                Paņem Rblock 21 cepuri un esi gangsta. Get some grip. <Sparkle size={8} className="text-gold/30" />
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            5. VIDEO BREAK — second basketball video
            ═══════════════════════════════════════ */}
        <section className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center overflow-hidden">
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-[0.4] brightness-[0.45] contrast-[1.15]">
            <source src="https://assets.mixkit.co/videos/2273/2273-1080.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 z-[1] bg-gradient-to-b from-void via-transparent to-void" />
          <div className="relative z-[5] text-center px-4">
            <p className="font-display text-[2.5rem] md:text-[5rem] uppercase leading-[0.85]">Game</p>
            <p className="text-[0.9rem] md:text-[1.5rem] font-thin tracking-[0.25em] uppercase text-gold/50">Never</p>
            <p className="font-display text-[2.5rem] md:text-[5rem] uppercase leading-[0.85] text-outline-gold">Stops</p>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            6. LIFESTYLE — full-bleed model photo
            ═══════════════════════════════════════ */}
        <section id="lifestyle" className="relative min-h-[60vh] md:min-h-[70vh] flex items-center overflow-hidden">
          <Image id="lifeImg" src="/images/lifestyle/woman-hoodie.jpg" alt="Rblock 21" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-void z-[1]" />
          <div id="lifeGlass" className="relative z-[5] m-6 md:m-12 max-w-md p-6 md:p-8 bg-void/40 backdrop-blur-xl border border-cream/5 rounded opacity-0 translate-y-5">
            <Image src="/images/logos/madona-glow.png" alt="Madona" width={300} height={120} className="h-12 md:h-16 w-auto mb-4 glow-gold-strong" />
            <h3 className="font-display text-xl md:text-2xl uppercase">No Madonas Ielām</h3>
            <p className="text-[0.8rem] md:text-[0.9rem] font-extralight text-cream/40 leading-relaxed mt-2">
              Mēs no Madonas. Un mēs neapraudamies. Mazpilsēta ar lielu ambīciju un vēl lielāku attieksmi.
            </p>
          </div>
        </section>

        <div className="gold-line" />

        {/* ═══════════════════════════════════════
            7. VALUES — with SVG decorative elements
            ═══════════════════════════════════════ */}
        <section className="py-24 md:py-32 px-6 md:px-16 overflow-hidden">
          <p className="section-label mb-2 text-[0.5rem] text-gold/30">Mūsu DNS</p>
          <h2 className="font-display text-[1.8rem] md:text-[2.5rem] text-center uppercase tracking-wide mb-12">
            Kas Mēs <span className="text-shimmer">Esam</span>
          </h2>
          <div className="max-w-3xl mx-auto space-y-0">
            {[
              { num: "01", word: "Iela", desc: "No basketbola laukumiem un pilsētas ritma", icon: "M12 2L2 7v10l10 5 10-5V7L12 2z" },
              { num: "02", word: "Kvalitāte", desc: "100% organiskā kokvilna, Eiropas ražošana", icon: "M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" },
              { num: "03", word: "Spēle", desc: "Basketbols ir mūsu DNS un iedvesma", icon: "M12 2a10 10 0 100 20 10 10 0 000-20zm0 3a7 7 0 110 14 7 7 0 010-14z" },
              { num: "04", word: "Brīvība", desc: "Būt sevi. Nēsāt ko gribi.", icon: "M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3" },
              { num: "05", word: "Madona", desc: "No mazas pilsētas ar lielu ambīciju", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
            ].map((v) => (
              <div key={v.num} className="val-row grid grid-cols-[40px_1fr] md:grid-cols-[50px_auto_1fr] gap-3 md:gap-6 items-center py-5 border-b border-gold/[0.04] opacity-0 -translate-x-8">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-gold/10 flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(212,168,83,0.4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d={v.icon} />
                  </svg>
                </div>
                <span className="font-display text-lg md:text-2xl uppercase">{v.word}</span>
                <span className="hidden md:block text-right text-[0.75rem] font-extralight text-cream/20">{v.desc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════
            8. NEON SIGN — with flickering glow
            ═══════════════════════════════════════ */}
        <section className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center overflow-hidden">
          <Image src="/images/lifestyle/neon-sign.jpg" alt="Rblock 21 neon" fill className="object-cover" />
          <div className="absolute inset-0 z-[1]" style={{ background: "radial-gradient(circle at 50% 40%, transparent 20%, rgba(3,3,3,0.7) 60%)" }} />
          <div className="absolute inset-0 z-[2] pointer-events-none" style={{
            background: "radial-gradient(ellipse at 50% 35%, rgba(212,168,83,0.1) 0%, transparent 50%)",
            animation: "neonFlicker 3s ease-in-out infinite",
          }} />
          <style jsx>{`@keyframes neonFlicker { 0%,100%{opacity:.6} 5%{opacity:.2} 10%{opacity:.8} 15%{opacity:.4} 20%{opacity:1} 80%{opacity:.9} 85%{opacity:.3} 90%{opacity:1} }`}</style>
          <div className="relative z-[5] text-center">
            <Image src="/images/logos/latvija-glow.png" alt="Latvija" width={400} height={160} className="h-20 md:h-28 w-auto mx-auto glow-gold-strong" />
          </div>
        </section>

        {/* ═══════════════════════════════════════
            9. MARQUEE — BIGGER, readable
            ═══════════════════════════════════════ */}
        <div className="overflow-hidden py-6 md:py-8 border-y border-gold/[0.04]">
          <div className="flex gap-8 md:gap-12 animate-[slide_20s_linear_infinite] w-max">
            {[...Array(2)].map((_, r) => (
              <div key={r} className="flex gap-8 md:gap-12 items-center">
                <span className="font-display text-xl md:text-3xl text-gold/10 uppercase tracking-widest whitespace-nowrap">Rblock 21</span>
                <span className="text-gold/15">✦</span>
                <span className="font-display text-xl md:text-3xl text-cream/[0.06] uppercase tracking-widest whitespace-nowrap">Madona</span>
                <span className="text-gold/15">✦</span>
                <span className="font-display text-xl md:text-3xl text-gold/10 uppercase tracking-widest whitespace-nowrap">Streetwear</span>
                <span className="text-gold/15">✦</span>
                <span className="font-display text-xl md:text-3xl text-cream/[0.06] uppercase tracking-widest whitespace-nowrap">Rajons</span>
                <span className="text-gold/15">✦</span>
              </div>
            ))}
          </div>
        </div>

        {/* ═══════════════════════════════════════
            10. CTA
            ═══════════════════════════════════════ */}
        <section id="ctaSection" className="relative py-32 md:py-44 text-center overflow-hidden px-6">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[8rem] md:text-[16rem] text-gold/[0.015] uppercase whitespace-nowrap pointer-events-none tracking-wider">
            21
          </div>
          <h2 id="ctaTitle" className="font-display text-[2.5rem] md:text-[4.5rem] uppercase leading-[0.85] relative z-[2] opacity-0 translate-y-6">
            Uzvelc.<br /><span className="text-shimmer">Izej.</span><br />Rādi.
          </h2>
          <p id="ctaSub" className="text-[0.8rem] md:text-[0.9rem] font-extralight text-cream/25 mt-6 tracking-wider relative z-[2] opacity-0">
            Tavs rajons. Tavs stils. Tavs Rblock. <Sparkle size={10} className="text-gold/25" />
          </p>
          <div className="mt-8 relative z-[2]">
            <button className="text-[0.7rem] font-semibold tracking-[0.1em] uppercase text-void bg-gold px-8 py-3.5 hover:bg-cream transition-all">
              Iečeko Šito
            </button>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            FOOTER
            ═══════════════════════════════════════ */}
        <footer className="border-t border-gold/[0.04] px-6 py-10 md:py-14">
          <div className="max-w-5xl mx-auto">
            {/* Top row */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-10">
              <Image src="/images/logos/logo.png" alt="Rblock 21" width={140} height={50} className="h-10 w-auto opacity-50" />
              <div className="flex gap-6">
                <a href="/" className="text-[0.7rem] font-light tracking-[0.1em] uppercase text-cream/25 hover:text-gold transition-colors">Sākums</a>
                <a href="/stils" className="text-[0.7rem] font-light tracking-[0.1em] uppercase text-cream/25 hover:text-gold transition-colors">Stils</a>
                <a href="/stasts" className="text-[0.7rem] font-light tracking-[0.1em] uppercase text-cream/25 hover:text-gold transition-colors">Stāsts</a>
                <a href="/kontakti" className="text-[0.7rem] font-light tracking-[0.1em] uppercase text-cream/25 hover:text-gold transition-colors">Kontakti</a>
              </div>
              <div className="flex gap-4">
                <a href="#" className="w-8 h-8 rounded-full border border-gold/10 flex items-center justify-center hover:border-gold/30 transition-colors" aria-label="Instagram">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(212,168,83,0.4)" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="rgba(212,168,83,0.4)" /></svg>
                </a>
                <a href="#" className="w-8 h-8 rounded-full border border-gold/10 flex items-center justify-center hover:border-gold/30 transition-colors" aria-label="TikTok">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(212,168,83,0.4)" strokeWidth="1.5"><path d="M9 12a4 4 0 104 4V4a5 5 0 005 5" /></svg>
                </a>
              </div>
            </div>
            {/* Divider */}
            <div className="gold-line mb-6" />
            {/* Bottom row */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-center">
              <span className="text-[0.6rem] font-thin text-cream/10 tracking-widest">
                <Image src="/images/logos/madona.png" alt="Madona" width={80} height={30} className="h-4 w-auto inline-block mr-2 opacity-30" />
                Latvija &middot; &copy; 2026
              </span>
              <span className="text-[0.55rem] font-thin text-cream/8">
                Site by <span className="text-cream/15">ECET Studios</span>
              </span>
            </div>
          </div>
        </footer>

    </div>
  );
}
