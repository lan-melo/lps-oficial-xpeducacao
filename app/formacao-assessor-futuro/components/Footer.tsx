export function Footer() {
  return (
    <footer className="bg-[var(--bg)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-10 grid md:grid-cols-3 gap-6 items-start">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[var(--accent)] flex items-center justify-center">
              <span className="font-serif text-black text-xs font-bold leading-none">XP</span>
            </div>
            <span className="font-mono text-[11px] text-[var(--muted)] tracking-[0.16em] uppercase hidden sm:block">
              XP Educação
            </span>
          </div>
          <span className="w-px h-4" style={{ background: "var(--line-strong)" }} />
          <div className="font-mono text-[11px] text-[var(--muted)] tracking-[0.22em] uppercase">
            Formação Assessor do Futuro
          </div>
        </div>
        <div className="text-[12px] text-[var(--muted)] leading-relaxed">
          Dados pilotados com alunos do programa piloto. Multiplicadores de 6× (mapeamento) e 4,5× (conversão)
          referem-se à comparação entre alunos do piloto e base de profissionais do mercado.
        </div>
        <div className="text-[12px] text-[var(--muted)] md:text-right">
          <div>CFP® é marca registrada da Planejar.</div>
          <div className="mt-2 font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--dim)]">
            © 2026 · XP Educação
          </div>
        </div>
      </div>
    </footer>
  );
}
