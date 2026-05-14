import { SectionHead } from "./atoms";

function FunnelRow({
  n,
  name,
  mult,
  pilotoW,
  controlW,
  placeholder,
}: {
  n: string;
  name: string;
  mult: string;
  pilotoW: number;
  controlW: number;
  placeholder?: boolean;
}) {
  return (
    <div className="grid grid-cols-12 gap-4 lg:gap-6 items-center py-6 lg:py-8 border-b border-[var(--line)] last:border-b-0">
      <div className="col-span-12 md:col-span-3 flex items-baseline gap-3 md:gap-4">
        <span className="font-mono text-[11px] text-[var(--dim)] tracking-[0.22em]">{n}</span>
        <span className="font-serif text-[20px] lg:text-[22px] leading-tight">{name}</span>
      </div>
      <div className="col-span-8 md:col-span-7">
        <div className="space-y-2">
          <div className="h-2.5 bg-white/30" style={{ width: `${controlW}%` }} />
          <div
            className={`h-2.5 ${placeholder ? "bg-[var(--accent)]/45 hatch-accent" : "bg-[var(--accent)]"}`}
            style={{ width: `${pilotoW}%` }}
          />
        </div>
      </div>
      <div className="col-span-4 md:col-span-2 text-right">
        <span className="font-serif text-[56px] lg:text-[80px] text-[var(--accent)] leading-none tracking-[-0.02em]">
          {mult}
        </span>
      </div>
    </div>
  );
}

function CaptureFunnel() {
  return (
    <div className="mt-10 lg:mt-14 border border-[var(--line)] bg-[var(--surface)]">
      <div className="px-6 lg:px-10 pt-7 lg:pt-9 pb-6 lg:pb-8 border-b border-[var(--line)]">
        <div className="flex items-center justify-between mb-5">
          <span className="font-mono text-[10px] tracking-[0.22em] text-[var(--accent)]">EXHIBIT 01</span>
          <span className="font-mono text-[10px] tracking-[0.22em] text-[var(--dim)] hidden md:inline">
            PILOTO ÷ CONTROLE · PROGRAMA PILOTO
          </span>
        </div>
        <h3 className="font-serif text-[26px] lg:text-[32px] leading-[1.1] max-w-3xl">
          O efeito composto se acumula{" "}
          <span className="italic text-[var(--accent)]">etapa após etapa</span> do funil.
        </h3>
      </div>
      <div className="px-6 lg:px-10">
        <FunnelRow n="01" name="Mapeamento de oportunidades" mult="6×" pilotoW={100} controlW={17} />
        <FunnelRow n="02" name="Conversão em clientes" mult="4.5×" pilotoW={66} controlW={15} />
        <FunnelRow n="03" name="Captação" mult="+36%" pilotoW={56} controlW={41} />
      </div>
      <div className="px-6 lg:px-10 py-4 border-t border-[var(--line)] flex flex-col md:flex-row md:items-center md:justify-between gap-2">
        <div className="flex items-center gap-5 font-mono text-[10px] tracking-[0.18em] uppercase">
          <span className="flex items-center gap-2 text-[var(--muted)]">
            <span className="w-4 h-1.5 bg-white/30" /> Grupo controle
          </span>
          <span className="flex items-center gap-2 text-[var(--accent)]">
            <span className="w-4 h-1.5 bg-[var(--accent)]" /> Grupo piloto
          </span>
        </div>
        <div className="font-mono text-[10px] text-[var(--dim)] tracking-[0.18em] uppercase">
          Fonte: programa piloto conduzido pelo XP Academy.
        </div>
      </div>
    </div>
  );
}

export function Section02Resultados() {
  return (
    <section id="resultados" className="border-b border-[var(--line)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <SectionHead
          index={2}
          kicker="O resultado em números"
          title={
            <>
              Mais em <span className="italic">cada</span> etapa do funil.
            </>
          }
          sub="Piloto vs. grupo controle."
        />
        <CaptureFunnel />
      </div>
    </section>
  );
}
