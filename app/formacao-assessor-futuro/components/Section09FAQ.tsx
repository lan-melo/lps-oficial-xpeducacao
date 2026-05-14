"use client";

import { useState } from "react";
import { SectionHead, Icon } from "./atoms";

const COMPARE_ROWS = [
  {
    c: "Conteúdo",
    o: "Genérico, vendas amplas",
    x: "Pilares específicos de assessoria: prospecção, captação, relacionamento, mindset",
  },
  {
    c: "Professores",
    o: "Acadêmicos ou consultores genéricos",
    x: "Top performers da rede XP, vivência prática",
  },
  {
    c: "Prática",
    o: "Apenas teoria em sala",
    x: "IA para simulações, análise de pitch, treino de objeções",
  },
  {
    c: "Networking",
    o: "Limitado a colegas de turma",
    x: "Imersão SP + Advisor Experience + ExpertXP — encontro com os melhores",
  },
  {
    c: "Trilha de evolução",
    o: "Nenhuma",
    x: "CFP® com Consultora Educacional + Comunidade vitalícia",
  },
];

function CompareTable() {
  return (
    <div className="mt-4 border border-[var(--line)] overflow-hidden">
      <div className="grid grid-cols-[1.3fr_1fr_1.2fr] bg-[var(--surface-2)]">
        <div className="px-4 py-3 font-mono text-[11px] text-[var(--muted)] tracking-[0.22em] uppercase border-r border-[var(--line)]">
          Critério
        </div>
        <div className="px-4 py-3 font-mono text-[11px] text-[var(--muted)] tracking-[0.22em] uppercase border-r border-[var(--line)]">
          Treinamentos corporativos
        </div>
        <div className="px-4 py-3 font-mono text-[11px] text-[var(--accent)] tracking-[0.22em] uppercase bg-[color:var(--accent-soft)]">
          Imersão de Alta Performance XP
        </div>
      </div>
      {COMPARE_ROWS.map((r, i) => (
        <div
          key={i}
          className={`grid grid-cols-[1.3fr_1fr_1.2fr] ${i < COMPARE_ROWS.length - 1 ? "border-b border-[var(--line)]" : ""}`}
        >
          <div className="px-4 py-4 text-[13px] font-medium border-r border-[var(--line)]">{r.c}</div>
          <div className="px-4 py-4 text-[13px] text-[var(--muted)] border-r border-[var(--line)] flex items-start gap-2">
            <Icon name="x" className="w-4 h-4 text-[var(--dim)] mt-0.5 shrink-0" />
            <span>{r.o}</span>
          </div>
          <div className="px-4 py-4 text-[13px] bg-[color:var(--accent-soft)] flex items-start gap-2">
            <Icon name="check" className="w-4 h-4 text-[var(--accent)] mt-0.5 shrink-0" />
            <span>{r.x}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function FAQItem({
  q,
  n,
  children,
  defaultOpen = false,
}: {
  q: string;
  n: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[var(--line)]">
      <button onClick={() => setOpen(!open)} className="w-full flex items-start gap-5 py-5 text-left">
        <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.22em] pt-1 shrink-0">Q.{n}</span>
        <span className="font-serif text-[20px] lg:text-[22px] leading-snug flex-1">{q}</span>
        <span className={`text-[var(--muted)] transition-transform shrink-0 ${open ? "rotate-45" : ""}`}>
          <Icon name="plus" className="w-5 h-5" />
        </span>
      </button>
      {open && (
        <div className="pl-[58px] pr-2 pb-6 text-[14px] text-[var(--muted)] leading-relaxed">{children}</div>
      )}
    </div>
  );
}

export function Section09FAQ() {
  return (
    <section id="faq" className="border-b border-[var(--line)] bg-[var(--bg-2)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 lg:py-24 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <SectionHead
            index={9}
            kicker="FAQ"
            title={
              <>
                Perguntas <span className="italic">frequentes</span>.
              </>
            }
            sub="As objeções mais comuns dos sócios — respondidas com objetividade."
          />
        </div>
        <div className="lg:col-span-8">
          <FAQItem n="01" q="Esta formação é para qual perfil de assessor?">
            Para assessores em qualquer estágio. Iniciantes e intermediários encontram aqui o ponto de entrada certo —
            a imersão de 3 dias, a IA de prática e os eventos da rede aceleram a curva sem exigir pré-requisito
            técnico. Seniores em evolução podem ir direto à Fase 3 (CFP®).
          </FAQItem>
          <FAQItem n="02" q="Posso inscrever a mim mesmo, meus assessores, ou ambos?">
            Sim, para os três cenários. O programa foi desenhado para sócios em carreira avançada — que também atuam
            como assessores — e para assessores indicados pelo escritório. No formulário de interesse, o sócio sinaliza
            para quem é a inscrição.
          </FAQItem>
          <FAQItem n="03" q="Como funciona o conteúdo online e a ferramenta de IA?">
            O conteúdo online é assíncrono e fica disponível antes, durante e depois dos 3 dias presenciais. A IA
            permite que o assessor pratique atendimentos, peça análise dos próprios pitches e treine objeções na
            rotina — quantas vezes precisar, sem comprometer a produção.
          </FAQItem>
          <FAQItem n="04" q="Quem ministra a imersão de 3 dias?">
            Profissionais com vivência prática — assessores e líderes de alta performance da rede XP, que trazem
            credibilidade e exemplos reais. Não professores de sala de aula.
          </FAQItem>
          <FAQItem n="05" defaultOpen q="Por que esta formação e não um treinamento corporativo qualquer?">
            <p>
              Existe diferença material em cinco eixos. Em todos eles, a Imersão de Alta Performance entrega algo que
              um treinamento corporativo não oferece:
            </p>
            <CompareTable />
          </FAQItem>
          <FAQItem n="06" q="Quando faz sentido fazer o CFP®?">
            O CFP® é o destino natural. Não existe assessor de alta performance que não passe por ele em algum
            momento. A Imersão de Alta Performance é a porta de entrada da trilha; o CFP® é o salto. Quando o aluno
            estiver pronto, a Consultora Educacional XP dedicada acompanha o processo do diagnóstico à prova.
          </FAQItem>
          <FAQItem n="07" q="Como meus assessores entram na Comunidade exclusiva?">
            A entrada requer aprovação no CFP®, melhor performance na turma, vínculo ativo na rede e indicadores
            consistentes. Sem CFP®, não há entrada — esse é o gatilho que separa quem chega à elite dos demais.
          </FAQItem>
          <FAQItem n="08" q="Já tenho CFP®, posso ser professor?">
            Sim. As vagas de docentes não estão fechadas — temos um processo seletivo aberto, com vagas remuneradas,
            para profissionais CFP® que queiram ensinar na formação. Manifeste interesse no formulário abaixo e nossa
            equipe entrará em contato com os próximos passos.
          </FAQItem>
        </div>
      </div>
    </section>
  );
}
