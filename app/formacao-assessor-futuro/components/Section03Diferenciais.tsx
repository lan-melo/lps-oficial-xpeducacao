import { Icon } from "./atoms";

const ITEMS = [
  {
    ic: "target",
    n: "01",
    t: "Técnica de prospecção apurada",
    s: "Maior capacidade de mapeamento estratégico de oportunidades, com método forte e estabelecido para captação.",
  },
  {
    ic: "banknote",
    n: "02",
    t: "Capacidade de fechar grandes contas",
    s: "Cliente de alto patrimônio compra um planejamento financeiro completo antes do produto. Ter mais repertório técnico destrava o ticket.",
  },
  {
    ic: "heart-handshake",
    n: "03",
    t: "Relacionamento que retém",
    s: "Melhor qualidade significa clientes mais fiéis, com maior LTV. Sua carteira cresce com consistência.",
  },
  {
    ic: "flame",
    n: "04",
    t: "Mentalidade de top performer",
    s: "Disciplina, rotina e processo dos profissionais que estão entre os melhores da rede.",
    highlight: true,
  },
];

export function Section03Diferenciais() {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--bg-2)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-10 lg:py-14">
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.22em]">§03</span>
          <span className="ribbed flex-1 max-w-[120px]" />
          <span className="font-mono text-[11px] text-[var(--muted)] uppercase tracking-[0.22em]">Diferenciais</span>
        </div>
        <div className="mb-8 lg:mb-10">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-[52px] leading-[1.02] tracking-[-0.01em] max-w-4xl">
            O que um{" "}
            <span className="italic text-[var(--accent)]">assessor de alta performance</span> entrega ao escritório.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[var(--line)] border border-[var(--line)]">
          {ITEMS.map((it, i) => (
            <div
              key={i}
              className={`p-6 lg:p-7 group relative ${it.highlight ? "bg-[color:var(--accent-soft)]" : "bg-[var(--bg-2)]"}`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-serif text-[40px] lg:text-[44px] text-[var(--accent)] leading-none tracking-[-0.02em]">
                  {it.n}
                </span>
                <Icon name={it.ic} className="w-5 h-5 text-[var(--accent)]" />
              </div>
              <h3 className="font-serif text-xl lg:text-[24px] leading-snug">{it.t}</h3>
              <p className="mt-2.5 text-[13px] text-[var(--muted)] leading-relaxed">{it.s}</p>
              {it.highlight ? (
                <div className="mt-4 pt-4 border-t border-[color:var(--accent-line)] flex items-center gap-2 font-mono text-[10px] text-[var(--accent)] tracking-[0.22em] uppercase">
                  <Icon name="arrow-right" className="w-3.5 h-3.5" />
                  Consolidado com a certificação CFP®
                </div>
              ) : (
                <div className="ribbed mt-5 group-hover:bg-[var(--accent)] transition-colors" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
