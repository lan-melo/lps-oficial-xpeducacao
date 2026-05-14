"use client";

import { Icon } from "./atoms";

const PILLAR_CARDS = [
  { n: "01", t: "Imersão e Prática", s: "3 dias presenciais em SP, conteúdo online e IA de prática contínua." },
  { n: "02", t: "Conexão com a Rede", s: "Advisor Experience e ExpertXP — os eventos dos melhores da rede." },
  { n: "03", t: "Certificação CFP® + Comunidade", s: "O salto. Consultora dedicada e acesso vitalício à elite do planejamento." },
];

function smoothScrollTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 56;
  window.scrollTo({ top: y, behavior: "smooth" });
}

export function LaunchHero() {
  return (
    <section className="relative border-b border-[var(--line)] bg-[var(--bg)] overflow-hidden">
      <div className="absolute inset-0 launch-grid opacity-50 pointer-events-none" />
      <div
        className="absolute -right-40 -bottom-40 w-[640px] h-[640px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(245,197,24,0.10) 0%, rgba(245,197,24,0) 60%)" }}
      />

      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-14 lg:pt-24 pb-16 lg:pb-24 relative">
        <div className="mb-10 lg:mb-14">
          <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.28em] uppercase">
            Lançamento exclusivo B2B Experience
          </span>
        </div>

        <div>
          <h1 className="launch-headline text-[44px] sm:text-[64px] lg:text-[104px] xl:text-[120px]">
            <span className="text-white">O assessor do futuro</span>
            <span className="text-[var(--accent)]">
              começa <em>aqui</em>.
            </span>
          </h1>
        </div>

        <div className="mt-12 lg:mt-16 max-w-3xl">
          <p className="text-[16px] lg:text-[18px] leading-relaxed" style={{ color: "rgba(244,244,240,0.78)" }}>
            Nos últimos anos, formamos os melhores assessores do mercado financeiro brasileiro —{" "}
            <span className="text-white font-medium">+10.000 pessoas impactadas</span>, da certificação e onboarding ao
            topo da rede. Agora chegou o próximo passo: unimos o método do{" "}
            <span className="text-white">XP Academy</span> à plataforma{" "}
            <span className="text-white">XP Educação</span> para formar, em escala, o assessor que o futuro vai exigir.
          </p>

          <div className="mt-9">
            <a
              href="#equacao"
              onClick={(e) => {
                e.preventDefault();
                smoothScrollTo("equacao");
              }}
              className="inline-flex items-center gap-2 bg-[var(--accent)] text-black font-medium px-7 py-4 text-[15px] uppercase tracking-[0.14em] hover:bg-yellow-300 transition-colors"
            >
              <span>QUERO CONHECER</span>
              <Icon name="arrow-down" className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Mini product card */}
        <div className="mt-16 lg:mt-20 border border-[var(--line)] bg-[var(--surface)] max-w-sm p-6 relative">
          <div className="absolute top-2 right-2 w-2 h-2 bg-[var(--accent)] rotate-45" />
          <div className="font-mono text-[10px] text-[var(--accent)] tracking-[0.22em] mb-4">FORMAÇÃO · 3 FASES</div>
          <ul className="relative space-y-3 mb-7">
            {PILLAR_CARDS.map((it, i) => (
              <li key={i} className="flex gap-3">
                <span className="font-mono text-[10px] text-[var(--accent)] tracking-[0.22em] uppercase shrink-0 pt-[3px]">
                  {it.n}
                </span>
                <div className="min-w-0">
                  <div className="text-[14px] font-medium leading-tight" style={{ color: "rgba(244,244,240,0.95)" }}>
                    {it.t}
                  </div>
                  <div className="text-[12.5px] leading-snug mt-1" style={{ color: "rgba(244,244,240,0.72)" }}>
                    {it.s}
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <a
            href="#lp-original"
            onClick={(e) => {
              e.preventDefault();
              smoothScrollTo("lp-original");
            }}
            className="inline-flex items-center justify-between w-full bg-[var(--accent)] text-black font-medium px-5 py-3.5 text-[13px] uppercase tracking-[0.18em] hover:bg-yellow-300 transition-colors"
          >
            <span>Conheça o programa</span>
            <Icon name="arrow-down" className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
