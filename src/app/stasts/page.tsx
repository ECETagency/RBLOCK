"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Footer from "@/components/Footer";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(useGSAP);

/* Sparkle */
function Sparkle({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg className={`sparkle inline-block ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z" fill="currentColor" />
    </svg>
  );
}

export default function StastsPage() {
  const main = useRef<HTMLDivElement>(null);

  /* Other GSAP animations */
  useGSAP(() => {
    // Scroll progress
    const bar = document.getElementById("scrollProgress");
    if (bar) gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 } });

    // Section entrances
    document.querySelectorAll(".story-fade").forEach((el, i) => {
      gsap.to(el, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", delay: i * 0.1,
        scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" } });
    });

    // SVG court draw
    document.querySelectorAll(".court-draw").forEach((path) => {
      const el = path as SVGPathElement;
      const length = el.getTotalLength();
      el.style.strokeDasharray = `${length}`;
      el.style.strokeDashoffset = `${length}`;
      gsap.to(el, { strokeDashoffset: 0, ease: "none",
        scrollTrigger: { trigger: "#courtSection", start: "top 70%", end: "bottom 40%", scrub: true } });
    });

    // Values slide in
    document.querySelectorAll(".val-row").forEach((r, i) => {
      gsap.to(r, { opacity: 1, x: 0, duration: 0.7, ease: "power2.out", delay: i * 0.1,
        scrollTrigger: { trigger: r, start: "top 85%", toggleActions: "play none none none" } });
    });

    // Neon flicker
    gsap.to("#neonGlow", { opacity: 0.3, duration: 0.1, repeat: -1, yoyo: true,
      repeatDelay: 2, ease: "steps(1)" });

    // Reverse parallax — Madona script moves UP while you scroll DOWN
    gsap.to("#reverseMadona", { yPercent: -60, ease: "none",
      scrollTrigger: { trigger: "#reverseMadona", start: "top bottom", end: "bottom top", scrub: true } });

  }, { scope: main });

  return (
    <div ref={main}>

      {/* ═══════════════════════════════════════
          1. HERO — Madona flyover VIDEO (made from drone frames)
          Full-screen auto-playing video, text overlay, works great on mobile
          ═══════════════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden">
        {/* Madona flyover video — made from 27 drone frames */}
        <video
          autoPlay muted loop playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-[0.5] brightness-[0.5]"
          poster="/images/madona/drone/frame-00.jpg"
        >
          <source src="/images/madona/flyover-web.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-void/40 via-void/20 to-void" />

        {/* Madona script floating over the video */}
        <div className="absolute top-[25%] left-1/2 -translate-x-1/2 z-[3] pointer-events-none">
          <Image src="/images/logos/madona-glow.png" alt="Madona" width={400} height={160} className="h-20 md:h-32 w-auto glow-gold-strong" />
        </div>

        {/* Title and intro text */}
        <div className="relative z-[5] text-center px-6 mt-16">
          <p className="font-[family-name:var(--font-script)] text-gold text-5xl md:text-7xl mb-4">Mūsu Stāsts</p>
          <p className="text-base md:text-lg font-extralight text-cream/50 leading-relaxed max-w-md mx-auto">
            No Madonas ielām — visai pasaulei. Šeit viss sākās.
          </p>
          <div className="w-12 h-px bg-gold/20 mt-6 mx-auto" />
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[5] text-center">
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-gold/20 mx-auto" />
          <p className="text-[0.45rem] font-thin tracking-[0.5em] uppercase text-gold/20 mt-2">Scroll</p>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          2. ORIGIN STORY — creative typography
          ═══════════════════════════════════════ */}
      <section className="py-24 md:py-36 px-6 md:px-16 overflow-hidden relative">
        {/* Reverse parallax — Latvija script moves UP */}
        <div id="reverseMadona" className="absolute top-[20%] right-[-5%] z-[1] pointer-events-none opacity-20">
          <Image src="/images/logos/latvija-glow.png" alt="" width={300} height={120} className="h-16 md:h-24 w-auto" />
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="story-fade opacity-0 translate-y-6 text-center mb-12">
            <p className="font-[family-name:var(--font-script)] text-gold text-3xl md:text-5xl">Mūsu Stāsts</p>
          </div>

          <div className="story-fade opacity-0 translate-y-6 space-y-6">
            <p className="text-base md:text-lg font-extralight text-cream/40 leading-relaxed">
              <span className="font-display text-2xl md:text-3xl text-cream/70 uppercase">21</span> — tas nav tikai cipars. Tas ir mūsu mājas numurs. Tas ir bloks, kurā mēs uzaugām. Tas ir rajons, kas mūs izveidoja.
            </p>
            <p className="text-base md:text-lg font-extralight text-cream/35 leading-relaxed">
              Rblock 21 dzima Madonā, Latvijā — mazpilsētā ar lielu sirdi un vēl lielāku ambīciju. Mēs nācām no basketbola laukumiem, no ielām, no rajona. Un mēs nolēmām — ja mēs varam spēlēt basketbolu kā vislabākie, mēs varam arī radīt apģērbu kā vislabākie.
            </p>
          </div>

          <div className="story-fade opacity-0 translate-y-6 mt-12 text-center">
            <p className="font-display text-xl md:text-3xl uppercase text-cream/50">
              No rajona — <span className="text-gold">visai pasaulei</span> <Sparkle size={12} className="text-gold/30" />
            </p>
          </div>
        </div>
      </section>

      <div className="gold-line" />

      {/* ═══════════════════════════════════════
          3. NEON SIGN SECTION — flickering glow
          ═══════════════════════════════════════ */}
      <section className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center overflow-hidden">
        <Image src="/images/lifestyle/neon-sign.jpg" alt="Rblock 21" fill className="object-cover" />
        <div className="absolute inset-0 z-[1]" style={{ background: "radial-gradient(circle at 50% 40%, transparent 20%, rgba(3,3,3,0.7) 60%)" }} />
        {/* Flickering neon glow */}
        <div id="neonGlow" className="absolute inset-0 z-[2] pointer-events-none" style={{
          background: "radial-gradient(ellipse at 50% 35%, rgba(212,168,83,0.12) 0%, transparent 50%)",
        }} />
        <div className="relative z-[5] text-center px-6">
          <p className="font-[family-name:var(--font-script)] text-gold/60 text-2xl md:text-4xl mb-2">Šeit viss sākās</p>
          <p className="text-sm font-extralight text-cream/25">Mūsu birojs. Mūsu telpa. Mūsu gaisma. <Sparkle size={8} className="text-gold/20" /></p>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          4. BASKETBALL COURT SVG — draws on scroll
          ═══════════════════════════════════════ */}
      <section id="courtSection" className="py-24 md:py-36 px-6 overflow-hidden">
        <div className="max-w-3xl mx-auto text-center">
          <div className="story-fade opacity-0 translate-y-6 mb-8">
            <p className="font-[family-name:var(--font-script)] text-gold text-3xl md:text-5xl mb-4">Basketbols</p>
            <p className="text-sm md:text-base font-extralight text-cream/30 leading-relaxed max-w-lg mx-auto">
              Basketbols ir vairāk nekā sports. Tā ir disciplīna, komandas gars, un nekad nepadoties. Tieši tā mēs domājam par savu zīmolu.
            </p>
          </div>

          {/* Basketball court SVG that draws itself on scroll */}
          <svg viewBox="0 0 600 300" className="w-full max-w-lg mx-auto mt-8" fill="none">
            {/* Court outline */}
            <rect x="10" y="10" width="580" height="280" rx="4" stroke="rgba(212,168,83,0.2)" strokeWidth="1.5" className="court-draw" />
            {/* Center line */}
            <line x1="300" y1="10" x2="300" y2="290" stroke="rgba(212,168,83,0.15)" strokeWidth="1" className="court-draw" />
            {/* Center circle */}
            <circle cx="300" cy="150" r="50" stroke="rgba(212,168,83,0.2)" strokeWidth="1.5" className="court-draw" />
            {/* Left three-point arc */}
            <path d="M10 80 Q120 150 10 220" stroke="rgba(212,168,83,0.15)" strokeWidth="1" className="court-draw" />
            {/* Right three-point arc */}
            <path d="M590 80 Q480 150 590 220" stroke="rgba(212,168,83,0.15)" strokeWidth="1" className="court-draw" />
            {/* Left key */}
            <rect x="10" y="100" width="100" height="100" stroke="rgba(212,168,83,0.12)" strokeWidth="1" className="court-draw" />
            {/* Right key */}
            <rect x="490" y="100" width="100" height="100" stroke="rgba(212,168,83,0.12)" strokeWidth="1" className="court-draw" />
            {/* Left hoop */}
            <circle cx="40" cy="150" r="10" stroke="rgba(212,168,83,0.25)" strokeWidth="1.5" className="court-draw" />
            {/* Right hoop */}
            <circle cx="560" cy="150" r="10" stroke="rgba(212,168,83,0.25)" strokeWidth="1.5" className="court-draw" />
          </svg>
        </div>
      </section>

      <div className="gold-line" />

      {/* ═══════════════════════════════════════
          5. THE BLOCK — what 21 means
          ═══════════════════════════════════════ */}
      <section className="py-24 md:py-32 px-6 md:px-16 overflow-hidden">
        <div className="max-w-3xl mx-auto">
          <div className="story-fade opacity-0 translate-y-6 text-center mb-8">
            <p className="font-display text-[4rem] md:text-[6rem] text-gold/[0.04] uppercase leading-none">21</p>
            <p className="font-[family-name:var(--font-script)] text-gold text-2xl md:text-4xl -mt-6 md:-mt-8">Rajons</p>
          </div>
          <div className="story-fade opacity-0 translate-y-6">
            <p className="text-base md:text-lg font-extralight text-cream/35 leading-relaxed text-center max-w-xl mx-auto">
              Katram rajonam ir savs raksturs. Katram blokam — sava enerģija. 21. bloks Madonā ir vieta, kur viss sākās. Kur basketbols satikās ar stilu. Kur draudzība kļuva par zīmolu.
            </p>
          </div>
          <div className="story-fade opacity-0 translate-y-6 mt-8 text-center">
            <p className="text-sm font-light text-cream/50">
              Un tagad šis rajons ir visur, kur ir Rblock 21. <Sparkle size={10} className="text-gold/30" />
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          6. VALUES — with SVG icons
          ═══════════════════════════════════════ */}
      <section className="py-24 md:py-32 px-6 md:px-16 overflow-hidden bg-surface">
        <div className="text-center mb-12">
          <p className="font-[family-name:var(--font-script)] text-gold text-3xl md:text-4xl">Ko mēs ticam</p>
        </div>
        <div className="max-w-3xl mx-auto space-y-0">
          {[
            { num: "01", word: "Autentiskums", desc: "Mēs esam tādi, kādi esam. Bez izlikšanās.", icon: "M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" },
            { num: "02", word: "Kvalitāte", desc: "Katrs šuvums, katrs materiāls — labākais.", icon: "M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3" },
            { num: "03", word: "Kopiena", desc: "No rajona. Priekš rajona. Ar rajonu.", icon: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" },
            { num: "04", word: "Enerģija", desc: "Basketbols. Iela. Mūzika. Kustība.", icon: "M13 2L3 14h9l-1 8 10-12h-9l1-8z" },
            { num: "05", word: "Lepnums", desc: "Par Madonu. Par Latviju. Par sevi.", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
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
          7. LATVIJA PRIDE
          ═══════════════════════════════════════ */}
      <section className="py-24 md:py-32 px-6 text-center overflow-hidden">
        <div className="story-fade opacity-0 translate-y-6">
          <Image src="/images/logos/latvija-glow.png" alt="Latvija" width={350} height={140} className="h-16 md:h-24 w-auto mx-auto glow-gold-strong mb-6" />
          <p className="font-display text-xl md:text-3xl uppercase text-cream/50">
            Radīts <span className="text-gold">Latvijā</span>. Nēsāts <span className="text-outline-gold">visur</span>.
          </p>
          <p className="text-sm font-extralight text-cream/25 mt-4 max-w-md mx-auto leading-relaxed">
            Mēs neesam no Ņujorkas vai Londonas. Mēs esam no Madonas. Un mēs ar to lepojamies.
          </p>
        </div>
      </section>

      <div className="gold-line" />

      {/* ═══════════════════════════════════════
          8. LIFESTYLE — model photo
          ═══════════════════════════════════════ */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        <Image src="/images/lifestyle/man-hoodie.jpg" alt="Rblock 21" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-void z-[1]" />
        <div className="relative z-[5] m-6 md:m-12 max-w-md p-6 md:p-8 bg-void/40 backdrop-blur-xl border border-cream/5 rounded">
          <p className="font-[family-name:var(--font-script)] text-gold text-xl md:text-2xl mb-2">Iela zina</p>
          <p className="text-sm font-extralight text-cream/30 leading-relaxed">
            Kad uzvelc Rblock 21, tu neesi vienkārši ģērbies. Tu esi izteicis sevi. Iela to redz. Iela to zina.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          9. CTA — back to products
          ═══════════════════════════════════════ */}
      <section className="py-32 md:py-44 text-center px-6 overflow-hidden">
        <div className="story-fade opacity-0 translate-y-6">
          <p className="font-[family-name:var(--font-script)] text-gold text-3xl md:text-5xl mb-4">Gatavs?</p>
          <p className="font-display text-2xl md:text-4xl uppercase text-cream/60">
            Iečeko <span className="text-shimmer">Kolekciju</span>
          </p>
          <a href="/stils" className="inline-block mt-8 text-[0.7rem] font-semibold tracking-[0.1em] uppercase text-void bg-gold px-8 py-3.5 hover:bg-cream transition-all">
            Apskatīt Stilu
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
