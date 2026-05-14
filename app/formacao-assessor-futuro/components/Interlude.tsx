import { Icon } from "./atoms";

const RECAP_ITEMS = [
  { ic: "users-round", t: "3 dias presenciais em SP" },
  { ic: "cpu", t: "IA contínua para prática" },
  { ic: "calendar-heart", t: "Advisor Experience + ExpertXP" },
];

export function Interlude() {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--bg)] relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-32 relative">
        <div className="flex items-center gap-4 mb-12 lg:mb-16">
          <span className="font-mono text-[10px] text-[var(--accent)] tracking-[0.22em]">PARTE I · CONCLUÍDA</span>
          <span className="ribbed flex-1" />
          <span className="font-mono text-[10px] text-[var(--muted)] tracking-[0.22em] hidden md:inline">
            MÓDULO 01 · IMERSÃO DE ALTA PERFORMANCE
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 max-w-3xl mb-16 lg:mb-20">
          {RECAP_ITEMS.map((p, i) => (
            <div key={i} className="flex items-center gap-3 border border-[var(--line)] px-3 py-2.5">
              <Icon name={p.ic} className="w-4 h-4 text-[var(--muted)]" />
              <span className="text-[12.5px] text-[var(--muted)] leading-snug">{p.t}</span>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-3 hidden lg:block">
            <div className="font-serif text-[260px] text-[var(--accent)] leading-[0.78] tracking-[-0.05em]">II</div>
            <div className="mt-3 font-mono text-[10px] text-[var(--accent)] tracking-[0.22em]">
              PARTE II · A PARTIR DAQUI
            </div>
          </div>
          <div className="lg:col-span-9">
            <div className="lg:hidden font-serif text-[120px] text-[var(--accent)] leading-[0.78] tracking-[-0.05em] mb-4">
              II
            </div>
            <div className="lg:hidden font-mono text-[10px] text-[var(--accent)] tracking-[0.22em] mb-6">
              PARTE II · A PARTIR DAQUI
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-[68px] leading-[1.02] tracking-[-0.01em]">
              Pode parar por aqui... ou seguir{" "}
              <span className="italic text-[var(--accent)]">até o fim</span>.
            </h2>
            <p className="mt-6 text-[16px] lg:text-[18px] text-[var(--muted)] leading-relaxed max-w-2xl">
              Tudo que você viu até agora é a{" "}
              <span className="text-white">Imersão de Alta Performance</span>, e pode ser feita sozinha. A partir daqui,
              descrevemos a{" "}
              <span className="text-[var(--accent)]">formação completa</span> — o caminho que recomendamos para quem
              quer o salto de carreira.
            </p>
            <div className="mt-8 flex items-center gap-3 flex-wrap">
              <span className="font-mono text-[10px] text-[var(--accent)] tracking-[0.22em]">PRÓXIMAS SEÇÕES</span>
              <span className="ribbed flex-1 max-w-[60px]" />
              <span className="font-mono text-[10px] text-[var(--muted)] tracking-[0.22em]">07 · O CFP®</span>
              <span className="text-[var(--dim)]">·</span>
              <span className="font-mono text-[10px] text-[var(--muted)] tracking-[0.22em]">O PREPARATÓRIO</span>
              <span className="text-[var(--dim)]">·</span>
              <span className="font-mono text-[10px] text-[var(--muted)] tracking-[0.22em]">A COMUNIDADE</span>
            </div>
          </div>
        </div>

        <div className="mt-12 lg:mt-16 flex items-center gap-4">
          <span className="font-mono text-[10px] text-[var(--muted)] tracking-[0.22em] hidden md:inline">
            MÓDULO 02 · A FORMAÇÃO COMPLETA
          </span>
          <span className="ribbed flex-1" />
          <span className="font-mono text-[10px] text-[var(--accent)] tracking-[0.22em]">RECOMENDADA ↓</span>
        </div>
      </div>
    </section>
  );
}
