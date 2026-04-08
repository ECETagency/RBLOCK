"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

export default function FloatingNav() {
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
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const show = visible || menuOpen;

  return (
    <>
      {/* Logo — top left */}
      <a href="/" className="fixed z-50" style={{
        top: "max(env(safe-area-inset-top, 16px), 16px)",
        left: "clamp(16px, 4vw, 32px)",
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(-20px)",
        transition: "opacity 0.4s ease, transform 0.4s ease",
        pointerEvents: show ? "auto" : "none",
      }}>
        <Image src="/images/logos/logo.png" alt="Rblock 21" width={240} height={90} className="h-12 md:h-16 w-auto" loading="eager" />
      </a>

      {/* Hamburger — top right */}
      <button className="fixed z-[100] flex flex-col gap-[5px] p-3 cursor-pointer bg-transparent border-none" style={{
        top: "max(env(safe-area-inset-top, 16px), 16px)",
        right: "clamp(16px, 4vw, 32px)",
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(-20px)",
        transition: "opacity 0.4s ease, transform 0.4s ease",
        pointerEvents: show ? "auto" : "none",
      }} onClick={() => setMenuOpen(v => !v)} aria-label="Menu">
        <span className="block w-6 h-[1.5px] transition-all duration-300" style={{ background: "rgba(212,168,83,0.6)", transform: menuOpen ? "rotate(45deg) translateY(3.25px)" : "none" }} />
        <span className="block w-6 h-[1.5px] transition-all duration-300" style={{ background: "rgba(212,168,83,0.6)", opacity: menuOpen ? 0 : 1 }} />
        <span className="block w-6 h-[1.5px] transition-all duration-300" style={{ background: "rgba(212,168,83,0.6)", transform: menuOpen ? "rotate(-45deg) translateY(-3.25px)" : "none" }} />
      </button>

      {/* Fullscreen menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[90] bg-void/90 backdrop-blur-md flex flex-col items-center justify-center gap-8" onClick={() => setMenuOpen(false)}>
          {/* Basketball VIDEO behind menu — dynamic, alive */}
          <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-[0.12] brightness-[0.4] pointer-events-none">
            <source src="https://assets.mixkit.co/videos/744/744-1080.mp4" type="video/mp4" />
          </video>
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
