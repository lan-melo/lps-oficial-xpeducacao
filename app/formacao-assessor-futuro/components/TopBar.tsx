"use client";

import { CTAButton } from "./atoms";

export function TopBar() {
  return (
    <div className="border-b border-[var(--line)] sticky top-0 z-40 backdrop-blur bg-[var(--bg)]/85">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[var(--accent)] flex items-center justify-center">
              <span className="font-serif text-black text-xs font-bold leading-none">XP</span>
            </div>
            <span className="font-mono text-[11px] text-[var(--muted)] tracking-[0.16em] uppercase hidden sm:block">
              XP Educação
            </span>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-[13px] text-[var(--muted)]">
          {[
            { label: "Resultados", href: "#resultados" },
            { label: "Jornada", href: "#jornada" },
            { label: "Imersão", href: "#imersao" },
            { label: "CFP®", href: "#cfp" },
            { label: "FAQ", href: "#faq" },
          ].map((item) => (
            <a key={item.href} className="hover:text-white transition-colors" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <CTAButton size="md" icon={null}>Tenho interesse</CTAButton>
      </div>
    </div>
  );
}
