import { SectionHead, Icon } from "./atoms";

const DAYS = [
  {
    n: "01",
    ic: "compass",
    t: "Mindset + Prospecção",
    bullets: [
      "Mentalidade de top performer · rotina e métricas",
      "Técnicas de prospecção apurada e cadência comercial",
      "Identificação de oportunidades na carteira existente",
    ],
  },
  {
    n: "02",
    ic: "handshake",
    t: "Relacionamento + Captação",
    accent: true,
    bullets: [
      "Relacionamento que retém: aderência e NPS",
      "Captação de grandes contas e ancoragem de patrimônio",
      "Tratamento de objeções e fechamento",
    ],
  },
  {
    n: "03",
    ic: "presentation",
    t: "Cases + Plano de Ação",
    bullets: [
      "Estudos de caso de top performers da rede",
      "Exercícios práticos e simulações em grupo",
      "Plano de ação individual para os próximos 90 dias",
    ],
  },
];

const AI_ITEMS = [
  { ic: "messages-square", label: "Simulações de atendimento" },
  { ic: "mic", label: "Análise de pitch" },
  { ic: "shield-check", label: "Treinamento de objeções" },
];

export function Section06Imersao() {
  return (
    <section id="imersao" className="border-b border-[var(--line)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <SectionHead
          index={6}
          kicker="A imersão"
          title={
            <>
              Três dias no escritório XP de São Paulo.{" "}
              <span className="italic text-[var(--accent)]">E uma IA que treina com você o ano todo.</span>
            </>
          }
          sub="A imersão presencial é desenhada para transformar produtividade — não apenas entregar teoria. A IA estende o aprendizado para o dia-a-dia."
        />

        <div className="mt-10 lg:mt-12 relative">
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-8">
            {DAYS.map((d, i) => (
              <div key={i} className="flex-1 relative">
                <div
                  className={`border bg-[var(--surface)] p-6 lg:p-7 h-full ${d.accent ? "border-[var(--accent)] bg-[color:var(--accent-soft)]" : "border-[var(--line)]"}`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.22em]">DIA {d.n}</span>
                    <Icon name={d.ic} className="w-5 h-5 text-[var(--accent)]" />
                  </div>
                  <div className="font-serif text-[24px] lg:text-[28px] leading-tight">{d.t}</div>
                  <ul className="mt-5 space-y-2.5">
                    {d.bullets.map((b, j) => (
                      <li key={j} className="flex gap-3 text-[13.5px] leading-snug">
                        <span className="text-[var(--accent)] shrink-0">▸</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {i < DAYS.length - 1 && (
                  <div className="hidden lg:flex absolute -right-6 top-1/2 -translate-y-1/2 z-10">
                    <svg width="40" height="22" viewBox="0 0 40 22" fill="none">
                      <line x1="0" y1="11" x2="30" y2="11" stroke="#F5C518" strokeWidth="1.4" />
                      <path d="M28 5 L38 11 L28 17" stroke="#F5C518" strokeWidth="1.4" fill="none" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* IA enabler bar */}
          <div className="mt-10 lg:mt-12 border border-[var(--accent)] bg-[color:var(--accent-soft)] relative">
            <div className="hidden lg:grid absolute -top-2 left-0 right-0 grid-cols-3 pointer-events-none">
              {DAYS.map((_, i) => (
                <div key={i} className="flex justify-center">
                  <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
                    <path d="M7 0 L14 8 L0 8 Z" fill="var(--bg)" stroke="#F5C518" strokeWidth="1" />
                  </svg>
                </div>
              ))}
            </div>
            <div className="p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-[auto_1fr] items-center gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[var(--accent)] text-black flex items-center justify-center shrink-0">
                  <Icon name="cpu" className="w-5 h-5" strokeWidth={1.8} />
                </div>
                <div>
                  <div className="font-mono text-[10px] text-[var(--accent)] tracking-[0.22em]">
                    INTELIGÊNCIA ARTIFICIAL · ENABLER
                  </div>
                  <div className="font-serif text-[22px] lg:text-[26px] leading-tight mt-1">
                    Prática contínua entre os dias presenciais e na rotina.
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {AI_ITEMS.map((item, i) => (
                  <div
                    key={i}
                    className="border border-[color:var(--accent-line)] bg-[var(--bg)] p-3 flex items-center gap-2"
                  >
                    <Icon name={item.ic} className="w-4 h-4 text-[var(--accent)] shrink-0" />
                    <div className="text-[13px]">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
