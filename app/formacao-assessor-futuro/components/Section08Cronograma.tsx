import { SectionHead, CTAButton, Icon } from "./atoms";

const STOPS = [
  {
    tag: "FINAL DE MAIO",
    t: "Abertura de inscrições",
    s: "Sócios de escritórios credenciados têm prioridade.",
    ic: "key-round",
  },
  {
    tag: "MAI – JUL",
    t: "Fase 1+2 · Imersão · IA · Eventos",
    s: "Três dias em SP + IA contínua + Advisor Experience e ExpertXP.",
    ic: "flag",
  },
  {
    tag: "A PARTIR DE AGO",
    t: "Fase 3 · CFP® com Consultoria Educacional XP",
    s: "O salto. Consultora dedicada do diagnóstico à prova.",
    ic: "award",
  },
];

export function Section08Cronograma() {
  return (
    <section className="border-b border-[var(--line)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <SectionHead
          index={8}
          kicker="Cronograma"
          title={
            <>
              Próximos <span className="italic">passos</span>.
            </>
          }
        />

        <div className="relative">
          <div
            className="absolute left-0 right-0 top-[34px] h-px"
            style={{ background: "var(--line-strong)" }}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STOPS.map((s, i) => (
              <div key={i} className="relative">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 bg-[var(--accent)] rotate-45 relative z-10" />
                  <div className="font-mono text-[11px] text-[var(--accent)] tracking-[0.22em]">{s.tag}</div>
                </div>
                <div className="border border-[var(--line)] bg-[var(--surface)] p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[11px] text-[var(--muted)] tracking-[0.22em]">
                      MARCO 0{i + 1}
                    </span>
                    <Icon name={s.ic} className="w-4 h-4 text-[var(--accent)]" />
                  </div>
                  <div className="font-serif text-xl leading-tight">{s.t}</div>
                  <div className="text-[12.5px] text-[var(--muted)] mt-2">{s.s}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 border border-[var(--line)] bg-[var(--surface)] p-6 lg:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="max-w-2xl">
            <div className="font-mono text-[11px] text-[var(--accent)] tracking-[0.22em] mb-2">VAGAS LIMITADAS</div>
            <div className="font-serif text-2xl lg:text-3xl leading-tight">
              Sócios de escritórios credenciados têm prioridade. Manifeste seu interesse para garantir acesso na
              abertura das inscrições.
            </div>
          </div>
          <CTAButton size="lg" variant="primary">
            Tenho interesse
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
