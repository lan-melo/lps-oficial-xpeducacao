import { Icon } from "./atoms";

function InputBlock({
  tag,
  line,
  segments,
}: {
  tag: string;
  line: React.ReactNode;
  segments: { label: string; text: string }[];
}) {
  return (
    <div className="border border-[var(--line)] bg-[var(--surface)] p-6 lg:p-7 relative eq-hatch">
      <div className="font-mono text-[10px] text-[var(--accent)] tracking-[0.22em] mb-3">{tag}</div>
      <div className="font-serif text-[22px] lg:text-[26px] leading-tight mb-5">{line}</div>
      <ul className="space-y-3">
        {segments.map((s, i) => (
          <li key={i} className="flex gap-3">
            <span className="font-mono text-[10px] text-[var(--accent)] tracking-[0.18em] uppercase shrink-0 pt-0.5">
              {s.label}
            </span>
            <span className="text-[12.5px] text-[var(--muted)] leading-snug">{s.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Operator({ symbol }: { symbol: string }) {
  return (
    <div className="hidden lg:flex items-center justify-center px-2">
      <span className="font-serif text-[48px] text-[var(--accent)] leading-none">{symbol}</span>
    </div>
  );
}

function ProductBlock() {
  return (
    <div className="border border-[var(--accent)] bg-[color:var(--accent-soft)] p-6 lg:p-7 flex flex-col">
      <div className="font-mono text-[10px] text-[var(--accent)] tracking-[0.22em] mb-3">PRODUTO</div>
      <div className="font-serif text-[28px] lg:text-[34px] leading-tight mb-2">
        Formação{" "}
        <span className="italic text-[var(--accent)]">Assessor do Futuro</span>
      </div>
      <p className="text-[13px] text-[var(--muted)] leading-relaxed mb-5">
        Imersão de Alta Performance + eventos da rede + preparatório CFP® — tudo integrado, numa trilha de 3 fases.
      </p>
      <div className="mt-auto flex items-center gap-2 text-[var(--accent)]">
        <Icon name="arrow-right" className="w-4 h-4" />
        <span className="font-mono text-[11px] tracking-[0.22em] uppercase">O que só a XP tem</span>
      </div>
    </div>
  );
}

export function TransitionBand() {
  return (
    <section id="equacao" className="relative border-b border-[var(--line)] bg-[var(--bg-2)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-14 lg:py-20">
        <h2 className="font-serif text-3xl md:text-4xl lg:text-[44px] leading-[1.05] tracking-[-0.01em] max-w-3xl mb-10 lg:mb-12">
          A combinação que{" "}
          <span className="italic text-[var(--accent)]"> só a XP tem</span>
        </h2>

        <div className="grid lg:grid-cols-[1fr_auto_1fr_auto_1.35fr] gap-5 lg:gap-4 items-stretch">
          <InputBlock
            tag="XP Academy"
            line={
              <>
                Expertise em <span className="italic">produtividade comercial</span>.
              </>
            }
            segments={[
              { label: "Foundation", text: "Onboarding e Lab. Alta Performance — base da carreira" },
              { label: "Performance", text: "Aceleradora Comercial e Rota Top 100 — captação no topo" },
              { label: "Elite", text: "Advisor Experience, Consultor 3.0, Rumo ao Private, Executive Club" },
            ]}
          />

          <Operator symbol="+" />

          <InputBlock
            tag="XP Educação"
            line={
              <>
                A edtech que forma o <span className="italic">mercado financeiro</span>.
              </>
            }
            segments={[
              { label: "Plataforma", text: "+20.000 alunos ativos em estrutura digital escalável" },
              { label: "Método", text: "Cursos preparatórios ANCORD, ANBIMA e CFP® com professores de ponta" },
              { label: "Qualidade", text: "Educação certificada, entregue com consistência em escala" },
            ]}
          />

          <Operator symbol="=" />

          <ProductBlock />
        </div>
      </div>
    </section>
  );
}
