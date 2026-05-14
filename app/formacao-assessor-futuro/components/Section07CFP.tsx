import { Icon } from "./atoms";

const CFP_TRAIL_STEPS = [
  { n: "01", ic: "messages-square", t: "Diagnóstico", s: "Aluno + Consultoria Educacional mapeiam pontos fortes e gaps em conjunto, e elaboram seu plano de estudos." },
  { n: "02", ic: "calendar-check", t: "Plano individual", s: "Calendário sob medida, blocos por matéria, marcos quinzenais." },
  { n: "03", ic: "book-open", t: "Estudo planejado", s: "Conteúdo encaixado em horários flexíveis, ao redor da rotina comercial." },
  { n: "04", ic: "repeat", t: "Follow up", s: "Check-ins periódicos. Plano se ajusta ao ritmo e ao desempenho." },
  { n: "05", ic: "trophy", t: "Prova CFP®", s: "Meta final. Suporte da Consultora até a aprovação." },
];

const CONSULTORA_ITEMS = [
  "Plano sob medida",
  "Revisões periódicas",
  "Replanejamento ágil",
  "Suporte até a prova",
];

export function Section07CFP() {
  return (
    <section id="cfp" className="border-b border-[var(--line)] bg-[var(--bg-2)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="flex items-center gap-3 mb-8">
          <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.22em]">§07</span>
          <span className="ribbed flex-1 max-w-[120px]" />
          <span className="font-mono text-[11px] text-[var(--muted)] uppercase tracking-[0.22em]">O salto</span>
        </div>

        {/* CFP lockup */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-center mb-12 lg:mb-14">
          <div className="lg:col-span-5">
            <div className="border border-[var(--accent)] bg-[color:var(--accent-soft)] px-5 py-4 lg:px-6 lg:py-5 relative">
              <span className="absolute top-2 left-3 font-mono text-[9px] text-[var(--accent)] tracking-[0.22em]">
                CERTIFICAÇÃO
              </span>
              <div className="flex items-baseline gap-1.5 mt-3">
                <span className="font-serif text-[88px] lg:text-[120px] leading-[0.82] text-[var(--accent)] tracking-[-0.04em]">
                  CFP
                </span>
                <span className="font-serif text-[30px] lg:text-[40px] text-[var(--accent)] leading-none">®</span>
              </div>
              <div className="mt-3 pt-3 border-t border-[color:var(--accent-line)] font-mono text-[10px] text-[var(--accent)] tracking-[0.18em] uppercase">
                Certified Financial Planner
              </div>
              <div className="mt-1.5 text-[12px] text-white/90 leading-snug">
                Em parceria com a <span className="text-[var(--accent)]">Planejar</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-[56px] leading-[1.02] tracking-[-0.01em]">
              O <span className="italic text-[var(--accent)]">ponto de inflexão</span> da carreira do assessor.
            </h2>
            <p className="mt-5 text-[var(--muted)] text-[15px] leading-relaxed max-w-xl">
              Reconhecimento institucional, repertório técnico completo e a chave para a comunidade dos melhores da rede.
            </p>
          </div>
        </div>

        {/* Preparatório CFP trilha */}
        <div className="mb-12 lg:mb-14">
          <p className="text-[var(--muted)] text-[14px] leading-relaxed max-w-2xl mb-10">
            Plano construído sob medida com a Consultora Educacional XP — do diagnóstico à prova. Encaixa nos horários
            do aluno e protege a produtividade do escritório por desenho.
          </p>

          <div className="relative">
            <div
              className="hidden lg:block absolute top-[16px] left-[10%] right-[10%] h-px"
              style={{ background: "rgba(245,197,24,0.35)" }}
            />
            <div className="hidden lg:grid absolute top-[10px] left-0 right-0 grid-cols-5 pointer-events-none">
              {CFP_TRAIL_STEPS.map((_, i) => (
                <div key={i} className="flex justify-center">
                  <div className="w-3 h-3 bg-[var(--accent)] rotate-45" />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-0 lg:pt-12 relative">
              {CFP_TRAIL_STEPS.map((st, i) => (
                <div
                  key={i}
                  className={`flex flex-col px-0 lg:px-5 ${i < CFP_TRAIL_STEPS.length - 1 ? "lg:border-r border-[var(--line)]" : ""}`}
                >
                  <div className="font-mono text-[11px] text-[var(--accent)] tracking-[0.22em] mb-3">ETAPA {st.n}</div>
                  <div className="w-12 h-12 border border-[var(--accent)] text-[var(--accent)] flex items-center justify-center mb-5">
                    <Icon name={st.ic} className="w-5 h-5" />
                  </div>
                  <div className="font-serif text-[22px] lg:text-[24px] leading-tight">{st.t}</div>
                  <div className="text-[13px] text-[var(--muted)] mt-2 leading-relaxed">{st.s}</div>
                </div>
              ))}
            </div>

            {/* Consultora enabler bar */}
            <div className="mt-10 lg:mt-12 border border-[var(--accent)] bg-[color:var(--accent-soft)] relative">
              <div className="hidden lg:grid absolute -top-2 left-0 right-0 grid-cols-5 pointer-events-none">
                {CFP_TRAIL_STEPS.map((_, i) => (
                  <div key={i} className="flex justify-center">
                    <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
                      <path d="M7 0 L14 8 L0 8 Z" fill="var(--bg)" stroke="#F5C518" strokeWidth="1" />
                    </svg>
                  </div>
                ))}
              </div>
              <div className="p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[var(--accent)] text-black flex items-center justify-center shrink-0">
                    <Icon name="user-round-cog" className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-[var(--accent)] tracking-[0.22em]">
                      CONSULTORA EDUCACIONAL XP · ENABLER
                    </div>
                    <div className="font-serif text-[22px] lg:text-[26px] leading-tight mt-1">
                      Presente em todas as etapas — do diagnóstico à prova.
                    </div>
                  </div>
                </div>
                <div className="hidden lg:block" />
                <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[12.5px] text-white/90 lg:max-w-md">
                  {CONSULTORA_ITEMS.map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-[var(--accent)]" /> {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-t border-[color:var(--accent-line)] px-6 lg:px-7 py-3 font-mono text-[10px] text-[var(--muted)] tracking-[0.18em] uppercase">
                Não é avulso — a Consultora Educacional acompanha cada aluno que opta pelo CFP®.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
