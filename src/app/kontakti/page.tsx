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

export default function KontaktiPage() {
  const main = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const bar = document.getElementById("scrollProgress");
    if (bar) gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 } });

    // Entrance animations
    document.querySelectorAll(".k-fade").forEach((el, i) => {
      gsap.to(el, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", delay: i * 0.1,
        scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" } });
    });

    // Reverse parallax on logo
    gsap.to("#kLogo", { yPercent: -30, ease: "none",
      scrollTrigger: { trigger: "#kLogo", start: "top bottom", end: "bottom top", scrub: true } });
  }, { scope: main });

  return (
    <div ref={main}>

      {/* ═══════════════════════════════════════
          HERO — Script font, minimal, drone photo bg
          ═══════════════════════════════════════ */}
      <section className="relative min-h-[70vh] flex flex-col justify-center items-center overflow-hidden px-6">
        {/* Drone photo as subtle background */}
        <Image src="/images/madona/frames/frame-13.jpg" alt="" fill className="object-cover opacity-15 brightness-50" />
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-void/60 via-void/30 to-void" />

        <div className="relative z-[5] text-center">
          <p className="font-[family-name:var(--font-script)] text-gold text-5xl md:text-7xl">Sazinies</p>
          <p className="font-display text-sm md:text-base uppercase tracking-[0.3em] text-cream/30 mt-2">
            Raksti mums <Sparkle size={8} className="text-gold/30" />
          </p>
          <p className="text-sm font-extralight text-cream/25 mt-4 max-w-md mx-auto">
            Raksti mums. Mēs atbildēsim. Varbūt. <span className="text-cream/40">(Joks. Mēs vienmēr atbildam.)</span>
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          CONTACT FORM — gold accented inputs
          ═══════════════════════════════════════ */}
      <section className="py-20 md:py-28 px-6 md:px-16">
        <div className="max-w-lg mx-auto">
          <div className="k-fade opacity-0 translate-y-6 space-y-5">
            <div>
              <label className="text-[0.6rem] font-light tracking-[0.3em] uppercase text-gold/40 mb-2 block">Tavs Vārds</label>
              <input type="text" placeholder="Kā tevi sauc?" className="w-full bg-transparent border border-gold/10 text-cream/70 px-4 py-3 text-sm font-light focus:border-gold/30 focus:outline-none transition-colors placeholder:text-cream/15" />
            </div>
            <div>
              <label className="text-[0.6rem] font-light tracking-[0.3em] uppercase text-gold/40 mb-2 block">E-pasts</label>
              <input type="email" placeholder="tavs@epasts.lv" className="w-full bg-transparent border border-gold/10 text-cream/70 px-4 py-3 text-sm font-light focus:border-gold/30 focus:outline-none transition-colors placeholder:text-cream/15" />
            </div>
            <div>
              <label className="text-[0.6rem] font-light tracking-[0.3em] uppercase text-gold/40 mb-2 block">Ziņa</label>
              <textarea rows={5} placeholder="Ko tu gribi mums pateikt?" className="w-full bg-transparent border border-gold/10 text-cream/70 px-4 py-3 text-sm font-light focus:border-gold/30 focus:outline-none transition-colors resize-none placeholder:text-cream/15" />
            </div>
            <button className="w-full text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-void bg-gold py-3.5 hover:bg-cream transition-all">
              Nosūtīt
            </button>
          </div>
        </div>
      </section>

      <div className="gold-line" />

      {/* ═══════════════════════════════════════
          SOCIAL LINKS — animated hover
          ═══════════════════════════════════════ */}
      <section className="py-20 px-6 text-center">
        <div className="k-fade opacity-0 translate-y-6">
          <p className="font-[family-name:var(--font-script)] text-gold text-3xl md:text-4xl mb-6">Seko Mums</p>
          <div className="flex gap-6 justify-center">
            <a href="#" className="group flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full border border-gold/10 flex items-center justify-center group-hover:border-gold/30 group-hover:bg-gold/5 transition-all">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(212,168,83,0.5)" strokeWidth="1.5" className="group-hover:stroke-gold transition-colors">
                  <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="rgba(212,168,83,0.5)" />
                </svg>
              </div>
              <span className="text-[0.6rem] font-light text-cream/20 group-hover:text-gold/50 transition-colors">Instagram</span>
            </a>
            <a href="#" className="group flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full border border-gold/10 flex items-center justify-center group-hover:border-gold/30 group-hover:bg-gold/5 transition-all">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(212,168,83,0.5)" strokeWidth="1.5" className="group-hover:stroke-gold transition-colors">
                  <path d="M9 12a4 4 0 104 4V4a5 5 0 005 5" />
                </svg>
              </div>
              <span className="text-[0.6rem] font-light text-cream/20 group-hover:text-gold/50 transition-colors">TikTok</span>
            </a>
            <a href="#" className="group flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-full border border-gold/10 flex items-center justify-center group-hover:border-gold/30 group-hover:bg-gold/5 transition-all">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(212,168,83,0.5)" strokeWidth="1.5" className="group-hover:stroke-gold transition-colors">
                  <path d="M4 4l11.733 16h4.267l-11.733-16zM4 20l6.768-6.768M20 4l-6.768 6.768" />
                </svg>
              </div>
              <span className="text-[0.6rem] font-light text-cream/20 group-hover:text-gold/50 transition-colors">X</span>
            </a>
          </div>
        </div>
      </section>

      <div className="gold-line" />

      {/* ═══════════════════════════════════════
          LOCATION — Madona
          ═══════════════════════════════════════ */}
      <section className="py-20 px-6 text-center overflow-hidden relative">
        <div id="kLogo" className="absolute top-[10%] right-[-3%] opacity-15 pointer-events-none">
          <Image src="/images/logos/logo-glow.png" alt="" width={300} height={120} className="h-20 w-auto" />
        </div>
        <div className="k-fade opacity-0 translate-y-6">
          <Image src="/images/logos/madona-glow.png" alt="Madona" width={250} height={100} className="h-12 md:h-16 w-auto mx-auto glow-gold mb-4" />
          <p className="font-display text-xl md:text-2xl uppercase text-cream/50">Latvija</p>
          <p className="text-sm font-extralight text-cream/25 mt-4 max-w-md mx-auto leading-relaxed">
            Mēs atrodamies Madonā, Latvijā. Mazpilsēta ar lielu ambīciju. Ja gribi — atnāc ciemos. Mēs vienmēr priecāsimies.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FAQ — accordion style
          ═══════════════════════════════════════ */}
      <section className="py-20 px-6 md:px-16 bg-surface">
        <div className="max-w-2xl mx-auto">
          <p className="font-[family-name:var(--font-script)] text-gold text-3xl md:text-4xl text-center mb-10">Biežākie Jautājumi</p>
          {[
            { q: "Kur var iegādāties Rblock 21?", a: "Pagaidām tikai caur mūsu sociālajiem tīkliem. Raksti mums DM vai izmanto kontaktu formu." },
            { q: "Vai jūs piegādājat visā Latvijā?", a: "Jā! Bezmaksas piegāde visā Latvijā pasūtījumiem no €50. Piegāde 2-4 darba dienas." },
            { q: "Kāds ir atgriešanas process?", a: "30 dienu atgriešana bez jautājumiem. Ja nepatīk — atgriez un saņem naudu atpakaļ." },
            { q: "Vai materiāli ir kvalitatīvi?", a: "100% organiskā kokvilna, ražots Eiropā. Mūsu hoodie ir 400gsm — bieza, silta, izturīga." },
            { q: "Ko nozīmē '21'?", a: "21 ir mūsu mājas numurs Madonā. Tas ir bloks, kurā viss sākās. Tas ir rajons." },
          ].map((faq, i) => (
            <details key={i} className="k-fade opacity-0 translate-y-4 border-b border-gold/[0.04] group">
              <summary className="py-4 cursor-pointer flex justify-between items-center text-sm md:text-base font-light text-cream/50 hover:text-cream/70 transition-colors list-none">
                {faq.q}
                <span className="text-gold/30 text-lg ml-4 group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="pb-4 text-sm font-extralight text-cream/25 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
