import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-gold/[0.04] px-6 py-10 md:py-14">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-10">
          <Image src="/images/logos/logo.png" alt="Rblock 21" width={200} height={75} className="h-14 w-auto opacity-60" />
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
        <div className="gold-line mb-6" />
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
  );
}
