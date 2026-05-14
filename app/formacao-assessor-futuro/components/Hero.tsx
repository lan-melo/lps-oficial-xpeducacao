import { Icon } from "./atoms";

function HeroVisual() {
  const rows = [
    { n: "01", name: "Mapeamento", mult: "6×", pilotoW: 100, controlW: 17 },
    { n: "02", name: "Conversão", mult: "4,5×", pilotoW: 66, controlW: 15 },
    { n: "03", name: "Captação", mult: "+36%", pilotoW: 56, controlW: 41 },
  ];

  return (
    <div className="relative lg:h-[560px] border border-[var(--line)] bg-[var(--surface)] overflow-hidden flex flex-col">
      {["top-3 left-3", "top-3 right-3", "bottom-3 left-3", "bottom-3 right-3"].map((p) => (
        <span key={p} className={`absolute ${p} font-mono text-[10px] text-[var(--dim)] z-10`}>
          +
        </span>
      ))}
      <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--line)] bg-[var(--surface-2)]">
        <span className="font-mono text-[10px] tracking-[0.22em] text-[var(--accent)]">EXHIBIT · PROGRAMA PILOTO</span>
        <span className="font-mono text-[10px] tracking-[0.22em] text-[var(--dim)] hidden sm:inline">
          PILOTO ÷ CONTROLE
        </span>
      </div>
      <div className="flex-1 flex flex-col">
        {rows.map((r, i, arr) => (
          <div
            key={i}
            className={`px-5 lg:px-6 py-5 lg:py-7 flex-1 flex flex-col justify-center ${i < arr.length - 1 ? "border-b border-[var(--line)]" : ""}`}
          >
            <div className="flex items-baseline gap-3 mb-3">
              <span className="font-mono text-[11px] text-[var(--dim)] tracking-[0.22em]">{r.n}</span>
              <span className="font-serif text-[20px] lg:text-[22px] leading-tight flex-1">{r.name}</span>
              <span className="font-serif text-[44px] lg:text-[56px] text-[var(--accent)] leading-none tracking-[-0.02em]">
                {r.mult}
              </span>
            </div>
            <div className="space-y-2">
              <div className="h-2 bg-white/30" style={{ width: `${r.controlW}%` }} />
              <div className="h-2 bg-[var(--accent)]" style={{ width: `${r.pilotoW}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-[var(--line)] px-5 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 font-mono text-[10px] tracking-[0.18em] uppercase">
          <span className="flex items-center gap-2 text-[var(--muted)]">
            <span className="w-3 h-1 bg-white/30" /> Controle
          </span>
          <span className="flex items-center gap-2 text-[var(--accent)]">
            <span className="w-3 h-1 bg-[var(--accent)]" /> Piloto
          </span>
        </div>
        <span className="font-mono text-[10px] text-[var(--dim)] tracking-[0.18em] uppercase">Fig. 01</span>
      </div>
    </div>
  );
}

const PILLARS = [
  {
    n: "01",
    icon: "users-round",
    t: "Imersão presencial de 3 dias",
    s: "Três dias intensivos no escritório XP de São Paulo. Cases reais, prática com IA, networking entre pares.",
  },
  {
    n: "02",
    icon: "cpu",
    t: "Conteúdo online + IA de prática",
    s: "Simulações de atendimento, análise de pitch e treino de objeções para evolução contínua.",
  },
  {
    n: "03",
    icon: "calendar-heart",
    t: "Eventos exclusivos da rede",
    s: "Advisor Experience + ExpertXP incluídos para todos os participantes.",
  },
  {
    n: "04",
    icon: "award",
    t: "CFP® + Comunidade vitalícia",
    s: "O destino natural da trilha. Consultora Educacional dedicada e acesso vitalício à rede dos planejadores de alta performance.",
    highlight: true,
  },
];

function HeroSeals() {
  return (
    <div className="mt-10 border border-[var(--line)]">
      <div className="flex items-center justify-between px-4 lg:px-5 py-2.5 border-b border-[var(--line)] bg-[var(--surface)]">
        <span className="font-mono text-[10px] text-[var(--accent)] tracking-[0.22em]">4 PILARES DA FORMAÇÃO</span>
        <span className="font-mono text-[10px] text-[var(--dim)] tracking-[0.22em] hidden md:inline">
          IMERSÃO → IA → REDE → CFP®
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((p, i) => (
          <div
            key={i}
            className={[
              "p-5 lg:p-6 flex flex-col gap-3",
              p.highlight ? "bg-[color:var(--accent-soft)]" : "",
              i < PILLARS.length - 1 ? "lg:border-r border-[var(--line)]" : "",
              i < PILLARS.length - 1 ? "border-b lg:border-b-0 border-[var(--line)]" : "",
            ].join(" ")}
          >
            <div className="flex items-center justify-between">
              <span
                className={`font-mono text-[10px] tracking-[0.22em] ${p.highlight ? "text-[var(--accent)]" : "text-[var(--dim)]"}`}
              >
                {p.n}
              </span>
              <Icon
                name={p.icon}
                className={`w-4 h-4 ${p.highlight ? "text-[var(--accent)]" : "text-[var(--muted)]"}`}
              />
            </div>
            <div className="font-serif text-[18px] lg:text-[20px] leading-tight">
              {p.highlight ? (
                <>
                  <span className="text-[var(--accent)]">CFP®</span> + Comunidade vitalícia
                </>
              ) : (
                p.t
              )}
            </div>
            <div className="text-[12px] text-[var(--muted)] leading-snug">{p.s}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative border-b border-[var(--line)]">
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-12 lg:pt-20 pb-14 lg:pb-20 relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <h1 className="font-serif text-[44px] sm:text-6xl lg:text-[80px] leading-[1.0] tracking-[-0.02em]">
              <span className="block">Formação</span>
              <span className="block italic text-[var(--accent)]">Assessor do Futuro</span>
            </h1>
            <p className="mt-7 text-[16px] lg:text-[17px] text-[var(--muted)] max-w-2xl leading-relaxed">
              Os números ao lado vêm de um{" "}
              <span className="text-white font-medium">programa piloto conduzido pelo XP Academy</span>: o método
              multiplica a performance dos assessores em cada etapa do funil — evidência da eficácia que a Formação
              Assessor do Futuro agora leva a toda a rede.
            </p>
            <div className="mt-8">
              <a
                href="#resultados"
                className="text-sm text-[var(--muted)] hover:text-white inline-flex items-center gap-2 transition-colors"
              >
                Ver a tese em números <Icon name="arrow-down" className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
        <HeroSeals />
      </div>
    </section>
  );
}
