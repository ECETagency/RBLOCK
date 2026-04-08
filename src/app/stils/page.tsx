"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Footer from "@/components/Footer";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(useGSAP);

function Sparkle({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg className={`sparkle inline-block ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z" fill="currentColor" />
    </svg>
  );
}

export default function StilsPage() {
  const main = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Scroll progress
    const bar = document.getElementById("scrollProgress");
    if (bar) gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 } });

    // ════════════════════════════════════
    // HERO: Basketball flies in, scripts from sides
    // ════════════════════════════════════
    const hTl = gsap.timeline({ delay: 0.3 });
    hTl.to("#stilsTitle", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0.2);
    // Basketball from top-right
    hTl.fromTo("#heroBall", { opacity: 0, y: -120, x: 80, rotation: -30 },
      { opacity: 0.85, y: 0, x: 0, rotation: 0, duration: 1.4, ease: "bounce.out" }, 0.4);
    // Latvija from LEFT
    hTl.fromTo("#heroLatvija", { opacity: 0, x: -200 },
      { opacity: 0.7, x: 0, duration: 1.2, ease: "power3.out" }, 0.5);
    // Madona from RIGHT
    hTl.fromTo("#heroMadona", { opacity: 0, x: 200 },
      { opacity: 0.7, x: 0, duration: 1.2, ease: "power3.out" }, 0.6);
    hTl.to("#heroSub", { opacity: 1, duration: 0.6 }, 1.2);

    // ════════════════════════════════════
    // BALL LAGS BEHIND — appears to drop as you scroll
    // The ball scrolls SLOWER than the page (positive yPercent = lags behind)
    // The next section (z-index: 10) scrolls over it = ball goes under the curved top
    // ════════════════════════════════════
    gsap.to("#heroBall", {
      yPercent: 80, rotation: 20, ease: "none",
      scrollTrigger: { trigger: "#heroBall", start: "top bottom", end: "bottom top", scrub: true },
    });
    // Latvija and Madona drift apart as you scroll
    gsap.to("#heroLatvija", {
      x: -120, opacity: 0, ease: "none",
      scrollTrigger: { trigger: "#heroLatvija", start: "top 60%", end: "top 10%", scrub: true },
    });
    gsap.to("#heroMadona", {
      x: 120, opacity: 0, ease: "none",
      scrollTrigger: { trigger: "#heroMadona", start: "top 60%", end: "top 10%", scrub: true },
    });

    // ════════════════════════════════════
    // PRODUCT SECTIONS
    // ════════════════════════════════════
    const prodEases = ["power3.out", "elastic.out(1,0.4)", "back.out(1.5)", "bounce.out"];
    document.querySelectorAll(".prod-scene").forEach((s, i) => {
      const img = s.querySelector(".prod-img");
      const txt = s.querySelector(".prod-text");
      if (img) {
        gsap.to(img, { opacity: 1, y: 0, x: 0, rotation: 0, duration: 1, ease: prodEases[i % 4],
          scrollTrigger: { trigger: s, start: "top 75%", toggleActions: "play none none none" } });
        // Parallax within section
        gsap.to(img, { yPercent: -20, ease: "none",
          scrollTrigger: { trigger: s, start: "top bottom", end: "bottom top", scrub: true } });
      }
      if (txt) gsap.to(txt, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", delay: 0.2,
        scrollTrigger: { trigger: s, start: "top 70%", toggleActions: "play none none none" } });
    });

    // Lifestyle parallax
    gsap.to("#lifeImg2", { yPercent: -12, ease: "none",
      scrollTrigger: { trigger: "#lifestyle2", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.to("#lifeGlass2", { opacity: 1, y: 0, duration: 0.8, ease: "power2.out",
      scrollTrigger: { trigger: "#lifestyle2", start: "top 60%", toggleActions: "play none none none" } });

    // CTA
    gsap.to("#stilsCta", { opacity: 1, y: 0, duration: 0.8, ease: "power4.out",
      scrollTrigger: { trigger: "#stilsCtaSection", start: "top 65%", toggleActions: "play none none none" } });

  }, { scope: main });

  return (
    <div ref={main}>

      {/* ═══════════════════════════════════════
          1. HERO — Basketball + scripts from sides
          ═══════════════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden px-6">
        {/* Basketball — sits at bottom center, will lag behind on scroll and go under next section */}
        <div id="heroBall" className="absolute bottom-[8%] left-1/2 -translate-x-1/2 w-[140px] md:w-[200px] z-[5] opacity-0 pointer-events-none">
          <Image src="/images/products/basketball-dark.png" alt="" width={500} height={500} className="w-full drop-shadow-[0_20px_50px_rgba(212,168,83,0.15)]" loading="eager" />
        </div>

        {/* Latvija from LEFT side — BIGGER and more visible */}
        <div id="heroLatvija" className="absolute top-[36%] left-[2%] md:left-[6%] z-[4] opacity-0 pointer-events-none">
          <Image src="/images/logos/latvija-glow.png" alt="Latvija" width={350} height={140} className="h-14 md:h-24 w-auto glow-gold-strong" />
        </div>

        {/* Madona from RIGHT side — BIGGER and more visible */}
        <div id="heroMadona" className="absolute top-[44%] right-[2%] md:right-[6%] z-[4] opacity-0 pointer-events-none">
          <Image src="/images/logos/madona-glow.png" alt="Madona" width={350} height={140} className="h-14 md:h-24 w-auto glow-gold-strong" />
        </div>

        {/* Title */}
        <div id="stilsTitle" className="relative z-[6] text-center opacity-0 translate-y-6">
          <p className="font-[family-name:var(--font-script)] text-gold text-5xl md:text-7xl mb-2">Stils</p>
          <p className="font-display text-sm md:text-lg uppercase tracking-[0.3em] text-cream/30">Iečeko Šito <Sparkle size={10} className="text-gold/30" /></p>
        </div>

        <p id="heroSub" className="relative z-[6] text-sm font-extralight text-cream/25 mt-8 text-center max-w-md opacity-0">
          Nav jēgas stāstīt. Vienkārši skaties. Un tad uzvelc.
        </p>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[6] text-center">
          <div className="w-px h-8 bg-gradient-to-b from-transparent to-gold/20 mx-auto" />
          <p className="text-[0.45rem] font-thin tracking-[0.4em] uppercase text-gold/20 mt-2">Scroll</p>
        </div>
      </section>

      {/* Ball goes under the next section — no spacer needed */}

      {/* ═══════════════════════════════════════
          3. HOODIE — with basketball hoop curve at top
          ═══════════════════════════════════════ */}
      <section className="prod-scene relative py-20 md:py-28 px-6 md:px-16 overflow-hidden bg-surface z-10" style={{ marginTop: "-20px" }}>
        {/* Curved "hoop rim" at the top of this section — ball slides UNDER this */}
        <div className="absolute top-[-45px] left-1/2 -translate-x-1/2 w-[130px] h-[65px] z-[12]">
          <svg viewBox="0 0 130 65" className="w-full h-full" fill="none">
            {/* The rim arc */}
            <path d="M5 0 Q5 60 65 60 Q125 60 125 0" stroke="rgba(212,168,83,0.3)" strokeWidth="2.5" fill="none" />
            {/* Net lines */}
            <line x1="25" y1="15" x2="55" y2="55" stroke="rgba(212,168,83,0.06)" strokeWidth="0.8" />
            <line x1="105" y1="15" x2="75" y2="55" stroke="rgba(212,168,83,0.06)" strokeWidth="0.8" />
            <line x1="45" y1="10" x2="60" y2="50" stroke="rgba(212,168,83,0.04)" strokeWidth="0.5" />
            <line x1="85" y1="10" x2="70" y2="50" stroke="rgba(212,168,83,0.04)" strokeWidth="0.5" />
          </svg>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 max-w-5xl mx-auto items-center">
          <div className="prod-img flex justify-center relative opacity-0 -translate-x-20 -rotate-3">
            <div className="absolute w-[280px] h-[280px] rounded-full bg-[radial-gradient(circle,rgba(212,168,83,0.05)_0%,transparent_70%)]" />
            <Image src="/images/products/hoodie.png" alt="Hoodie" width={700} height={900}
              className="max-w-[260px] md:max-w-[360px] w-full drop-shadow-[0_25px_60px_rgba(0,0,0,0.5)]" />
          </div>
          <div className="prod-text opacity-0 translate-y-8">
            <p className="font-[family-name:var(--font-script)] text-gold text-2xl md:text-3xl">Kapučjaka</p>
            <h3 className="font-display text-2xl md:text-3xl uppercase mt-1">Court Hoodie</h3>
            <p className="text-[0.85rem] md:text-base font-extralight text-cream/35 leading-relaxed mt-3 max-w-md">
              400gsm organiskā kokvilna. Biezs flīsa oderis. Izšūts Rblock 21 logo. Oversized piegriezums, kas kļūst labāks ar katru valkāšanu.
            </p>
            <p className="text-cream/60 text-base mt-4 font-medium">Beidz meklēt. Atradi. <Sparkle size={10} className="text-gold/30" /></p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          4. T-SHIRT — slides in from RIGHT (reversed)
          ═══════════════════════════════════════ */}
      <section className="prod-scene py-20 md:py-28 px-6 md:px-16 overflow-hidden bg-surface">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 max-w-5xl mx-auto items-center">
          <div className="prod-text opacity-0 translate-y-8 md:order-1">
            <p className="font-[family-name:var(--font-script)] text-gold text-2xl md:text-3xl">T-krekls</p>
            <h3 className="font-display text-2xl md:text-3xl uppercase mt-1">Street Tee</h3>
            <p className="text-[0.85rem] md:text-base font-extralight text-cream/35 leading-relaxed mt-3 max-w-md">
              240gsm kokvilna ar zelta apdruku. Oversized piegriezums. Dubults stiegrojums kaklā. Vienkārši uzvelc un ej.
            </p>
            <p className="text-cream/60 text-base mt-4 font-medium">Tev šis patiks. Uzticies. <Sparkle size={10} className="text-gold/30" /></p>
          </div>
          <div className="prod-img flex justify-center relative opacity-0 translate-x-20 rotate-2 md:order-2">
            <div className="absolute w-[260px] h-[260px] rounded-full bg-[radial-gradient(circle,rgba(212,168,83,0.04)_0%,transparent_70%)]" />
            <Image src="/images/products/tshirt.png" alt="T-shirt" width={600} height={800}
              className="max-w-[240px] md:max-w-[320px] w-full drop-shadow-[0_25px_60px_rgba(0,0,0,0.5)]" />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          5. CAP — drops from ABOVE
          ═══════════════════════════════════════ */}
      <section className="prod-scene py-20 md:py-28 px-6 md:px-16 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 max-w-5xl mx-auto items-center">
          <div className="prod-img flex justify-center relative opacity-0 -translate-y-20">
            <div className="absolute w-[240px] h-[240px] rounded-full bg-[radial-gradient(circle,rgba(212,168,83,0.04)_0%,transparent_70%)]" />
            <Image src="/images/products/cap-dark.png" alt="Cap" width={500} height={500}
              className="max-w-[220px] md:max-w-[300px] w-full drop-shadow-[0_20px_50px_rgba(0,0,0,0.4)]" />
          </div>
          <div className="prod-text opacity-0 translate-y-8">
            <p className="font-[family-name:var(--font-script)] text-gold text-2xl md:text-3xl">Cepure</p>
            <h3 className="font-display text-2xl md:text-3xl uppercase mt-1">Snapback Cap</h3>
            <p className="text-[0.85rem] md:text-base font-extralight text-cream/35 leading-relaxed mt-3 max-w-md">
              Strukturēta snapback ar izšūtu zelta logo. Regulējams. Melna ar zelta detaļām — klasika.
            </p>
            <p className="text-cream/60 text-base mt-4 font-medium">Tavai galvai vajag šo. <Sparkle size={10} className="text-gold/30" /></p>
          </div>
        </div>
      </section>

      <div className="gold-line" />

      {/* ═══════════════════════════════════════
          6. LIFESTYLE BREAK — full bleed photo
          ═══════════════════════════════════════ */}
      <section id="lifestyle2" className="relative min-h-[50vh] md:min-h-[60vh] flex items-center overflow-hidden">
        <Image id="lifeImg2" src="/images/lifestyle/woman-full.jpg" alt="Rblock 21" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-void z-[1]" />
        <div id="lifeGlass2" className="relative z-[5] m-6 md:m-12 max-w-sm p-6 md:p-8 bg-void/40 backdrop-blur-xl border border-cream/5 rounded opacity-0 translate-y-5">
          <p className="font-[family-name:var(--font-script)] text-gold text-xl md:text-2xl mb-2">Iela zina</p>
          <p className="text-sm font-extralight text-cream/30 leading-relaxed">
            Nav jēgas slēpt savu stilu. Iela to redzēs. Iela to novērtēs. Iela to atcerēsies.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          7. BASKETBALL PRODUCT — bounces in
          ═══════════════════════════════════════ */}
      <section className="prod-scene py-20 md:py-28 px-6 md:px-16 overflow-hidden bg-surface">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 max-w-5xl mx-auto items-center">
          <div className="prod-text opacity-0 translate-y-8 md:order-1">
            <p className="font-[family-name:var(--font-script)] text-gold text-2xl md:text-3xl">Bumba</p>
            <h3 className="font-display text-2xl md:text-3xl uppercase mt-1">Game Ball</h3>
            <p className="text-[0.85rem] md:text-base font-extralight text-cream/35 leading-relaxed mt-3 max-w-md">
              Rblock 21 basketbola bumba. Jo kāpēc spēlēt ar parastu bumbu, ja var spēlēt ar savu? Iela gaida.
            </p>
            <p className="text-cream/60 text-base mt-4 font-medium">Ar šo bumbu tu nedalies. <Sparkle size={10} className="text-gold/30" /></p>
          </div>
          <div className="prod-img flex justify-center relative opacity-0 translate-y-16">
            <div className="absolute w-[250px] h-[250px] rounded-full bg-[radial-gradient(circle,rgba(212,168,83,0.05)_0%,transparent_70%)]" />
            <Image src="/images/products/basketball-dark.png" alt="Basketball" width={500} height={500}
              className="max-w-[220px] md:max-w-[280px] w-full drop-shadow-[0_20px_50px_rgba(212,168,83,0.1)] md:order-2" />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          8. MARQUEE
          ═══════════════════════════════════════ */}
      <div className="overflow-hidden py-6 border-y border-gold/[0.04]">
        <div className="flex gap-8 md:gap-12 animate-[slide_20s_linear_infinite] w-max">
          {[...Array(2)].map((_, r) => (
            <div key={r} className="flex gap-8 md:gap-12 items-center">
              <span className="font-display text-xl md:text-3xl text-gold/10 uppercase tracking-widest whitespace-nowrap">Hoodie</span>
              <Image src="/images/products/hoodie.png" alt="" width={40} height={50} className="h-8 w-auto opacity-15 inline-block mx-2" />
              <span className="font-display text-xl md:text-3xl text-cream/[0.06] uppercase tracking-widest whitespace-nowrap">T-krekls</span>
              <Image src="/images/products/tshirt.png" alt="" width={40} height={50} className="h-8 w-auto opacity-15 inline-block mx-2" />
              <span className="font-display text-xl md:text-3xl text-gold/10 uppercase tracking-widest whitespace-nowrap">Cepure</span>
              <Image src="/images/products/cap-dark.png" alt="" width={40} height={30} className="h-6 w-auto opacity-15 inline-block mx-2" />
              <span className="font-display text-xl md:text-3xl text-cream/[0.06] uppercase tracking-widest whitespace-nowrap">Bumba</span>
              <Image src="/images/products/basketball-dark.png" alt="" width={30} height={30} className="h-7 w-auto opacity-15 inline-block mx-2" />
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════
          9. CTA
          ═══════════════════════════════════════ */}
      <section id="stilsCtaSection" className="py-32 md:py-44 text-center px-6 overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[8rem] md:text-[14rem] text-gold/[0.015] uppercase whitespace-nowrap pointer-events-none">
          21
        </div>
        <div id="stilsCta" className="opacity-0 translate-y-6">
          <p className="font-[family-name:var(--font-script)] text-gold text-3xl md:text-5xl mb-4">Gatavs?</p>
          <p className="font-display text-2xl md:text-4xl uppercase text-cream/60">
            Uzvelc. <span className="text-shimmer">Izej.</span> Rādi.
          </p>
          <a href="/kontakti" className="inline-block mt-8 text-[0.7rem] font-semibold tracking-[0.1em] uppercase text-void bg-gold px-8 py-3.5 hover:bg-cream transition-all">
            Sazinies
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
