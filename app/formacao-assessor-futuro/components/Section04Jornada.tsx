import { SectionHead } from "./atoms";

interface PhaseCardProps {
  idx: string;
  title: string;
  lead: string;
  items: { t: string; s: string }[];
  accent?: boolean;
}

function PhaseCard({ idx, title, lead, items, accent }: PhaseCardProps) {
  return (
    <div
      className={`border p-6 lg:p-7 relative h-full ${accent ? "border-[var(--accent)] bg-[color:var(--accent-soft)]" : "border-[var(--line)]"}`}
      style={{ backgroundColor: accent ? undefined : "rgb(24, 24, 24)" }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.22em]">NÍVEL {idx}</span>
      </div>
      <h3 className="font-serif text-[26px] lg:text-[30px] leading-tight">{title}</h3>
      <p className="text-[13px] text-[var(--muted)] mt-2 leading-relaxed">{lead}</p>
      <ul className="mt-5 space-y-3">
        {items.map((it, i) => (
          <li key={i} className="flex gap-3">
            <span className="mt-1 w-1.5 h-1.5 bg-[var(--accent)] shrink-0" />
            <div>
              <div className="text-[13px] font-medium">{it.t}</div>
              <div className="text-[12px] text-[var(--muted)] leading-snug">{it.s}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Section04Jornada() {
  return (
    <section id="jornada" className="border-b border-[var(--line)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <SectionHead
          index={4}
          kicker="A jornada"
          title={
            <span className="lg:whitespace-nowrap">
              Formação completa{" "}
              <span className="italic text-[var(--accent)]">em três níveis</span>.
            </span>
          }
          sub="Pensada para entregar repertório, prática e a certificação que coroa a carreira."
        />

        <div className="grid lg:grid-cols-3 gap-5 items-stretch">
          <PhaseCard
            idx="01"
            title="Conexão com a Rede"
            lead="Os dois eventos exclusivos do calendário XP. Onde você se conecta com os melhores da rede."
            items={[
              { t: "Advisor Experience", s: "Encontro dos melhores assessores e consultores da rede." },
              { t: "ExpertXP", s: "Acesso à maior feira de investimentos do mundo." },
              { t: "Networking estratégico", s: "Mesa redonda entre pares e líderes da assessoria." },
            ]}
          />
          <PhaseCard
            accent
            idx="02"
            title="Imersão e Prática"
            lead="Três dias intensivos em São Paulo + conteúdo online de apoio + ferramenta de IA para prática contínua."
            items={[
              {
                t: "Imersão presencial · 3 dias em São Paulo",
                s: "Cases reais e exercícios práticos com top performers da rede.",
              },
              {
                t: "Conteúdo online sob demanda",
                s: "Aulas, materiais e exercícios para revisitar antes, durante e depois.",
              },
              {
                t: "IA para simulações, pitch e objeções",
                s: "Prática contínua na rotina, com feedback técnico imediato.",
              },
            ]}
          />
          <PhaseCard
            idx="03"
            title="CFP e Comunidade Alumni"
            lead="O salto. Consultora Educacional dedicada, certificação CFP® e acesso à comunidade dos planejadores de alta performance — vitalício."
            items={[
              {
                t: "CFP® com Consultora Educacional XP",
                s: "Plano individual sob medida, do diagnóstico à prova.",
              },
              {
                t: "Comunidade exclusiva (pós-aprovação)",
                s: "Acesso permanente à rede dos planejadores de referência.",
              },
              {
                t: "Network vitalício",
                s: "Top performers, líderes da assessoria e iniciativas estratégicas da XP.",
              },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
