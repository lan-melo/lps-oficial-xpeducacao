"use client";

import { useState } from "react";
import { SectionHead, Icon } from "./atoms";

function RadioCard({
  name,
  value,
  label,
  checked,
  onChange,
}: {
  name: string;
  value: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label
      className={`radio-card border border-[var(--line)] p-3 cursor-pointer flex items-center gap-3 transition-colors ${!checked ? "hover:bg-white/5" : ""}`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="accent-yellow-400"
      />
      <span className="text-[13px]">{label}</span>
    </label>
  );
}

const FORM_FIELDS = [
  { l: "Nome completo*", t: "text", p: "Como você assina" },
  { l: "E-mail corporativo*", t: "email", p: "voce@escritorio.com.br" },
  { l: "Telefone*", t: "tel", p: "(00) 00000-0000" },
  { l: "Escritório credenciado XP*", t: "text", p: "Razão social do escritório" },
];

export function Section10Form() {
  const [target, setTarget] = useState("mim");
  const [professorInterest, setProfessorInterest] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="interesse" className="border-b border-[var(--line)]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <SectionHead
              index={10}
              kicker="Tenho interesse"
              title={
                <>
                  Acelere a{" "}
                  <span className="italic text-[var(--accent)]">performance</span> dos seus assessores.
                </>
              }
              sub="Vagas limitadas. Sócios de escritórios credenciados têm prioridade. Manifeste seu interesse e receba prioridade na abertura das inscrições."
            />

            <div className="grid grid-cols-3 gap-3 mt-6 max-w-md">
              {["CFP®", "Planejar", "XP"].map((s) => (
                <div
                  key={s}
                  className="border border-[var(--line)] bg-[var(--surface)] aspect-[5/2] flex items-center justify-center font-mono text-[12px] tracking-[0.2em] text-[var(--muted)]"
                >
                  {s}
                </div>
              ))}
            </div>
            <div className="mt-4 font-mono text-[10px] text-[var(--dim)] tracking-[0.18em] uppercase">
              Selos institucionais
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="border border-[var(--line)] bg-[var(--surface)] p-6 lg:p-8"
            >
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="w-14 h-14 mx-auto bg-[var(--accent)] text-black flex items-center justify-center">
                    <Icon name="check" className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <div className="font-serif text-3xl mt-5">Interesse registrado.</div>
                  <p className="text-[var(--muted)] text-[14px] mt-3 max-w-md mx-auto">
                    Nossa equipe entrará em contato na abertura das inscrições. Sócios credenciados são contatados
                    primeiro.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-[11px] text-[var(--accent)] tracking-[0.22em]">FORMULÁRIO</span>
                    <span className="font-mono text-[11px] text-[var(--muted)] tracking-[0.22em]">
                      CAMPOS OBRIGATÓRIOS *
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {FORM_FIELDS.map((f, i) => (
                      <label key={i} className="block">
                        <span className="font-mono text-[11px] text-[var(--muted)] tracking-[0.18em] uppercase">
                          {f.l}
                        </span>
                        <input
                          type={f.t}
                          placeholder={f.p}
                          className="mt-2 w-full bg-transparent border border-[var(--line)] focus:border-[var(--accent)] outline-none px-3 py-2.5 text-[14px] placeholder:text-[var(--dim)]"
                        />
                      </label>
                    ))}
                    <label className="block md:col-span-2">
                      <span className="font-mono text-[11px] text-[var(--muted)] tracking-[0.18em] uppercase">
                        Código de assessor XP{" "}
                        <span className="normal-case text-[var(--dim)]">(opcional · usado para segmentação)</span>
                      </span>
                      <input
                        type="text"
                        placeholder="A0000000"
                        className="mt-2 w-full bg-transparent border border-[var(--line)] focus:border-[var(--accent)] outline-none px-3 py-2.5 text-[14px] font-mono placeholder:text-[var(--dim)]"
                      />
                    </label>
                  </div>

                  <div className="mt-6">
                    <span className="font-mono text-[11px] text-[var(--muted)] tracking-[0.18em] uppercase">
                      Inscrição para*
                    </span>
                    <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-3">
                      <RadioCard
                        name="target"
                        value="mim"
                        label="Mim mesmo"
                        checked={target === "mim"}
                        onChange={() => setTarget("mim")}
                      />
                      <RadioCard
                        name="target"
                        value="assessores"
                        label="Meus assessores"
                        checked={target === "assessores"}
                        onChange={() => setTarget("assessores")}
                      />
                      <RadioCard
                        name="target"
                        value="ambos"
                        label="Ambos"
                        checked={target === "ambos"}
                        onChange={() => setTarget("ambos")}
                      />
                    </div>
                  </div>

                  <label
                    className={`mt-5 block border cursor-pointer transition-colors ${professorInterest ? "border-[var(--accent)] bg-[color:var(--accent-soft)]" : "border-[var(--line)] hover:bg-white/5"}`}
                  >
                    <div className="p-4 flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={professorInterest}
                        onChange={(e) => setProfessorInterest(e.target.checked)}
                        className="mt-1 accent-yellow-400"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-[10px] text-[var(--accent)] tracking-[0.22em]">
                            CORPO DOCENTE
                          </span>
                          <span className="font-mono text-[10px] text-[var(--dim)] tracking-[0.18em]">
                            VAGAS REMUNERADAS
                          </span>
                        </div>
                        <div className="font-serif text-[17px] leading-tight mt-1.5">
                          Já tenho CFP® e quero ser professor.
                        </div>
                        <div className="text-[12px] text-[var(--muted)] mt-1 leading-snug">
                          Marque para entrar no processo seletivo de docentes. Avaliamos perfil e ajustamos próximos
                          passos no contato.
                        </div>
                      </div>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 mt-6 text-[12.5px] text-[var(--muted)]">
                    <input type="checkbox" defaultChecked className="mt-1 accent-yellow-400" />
                    <span>Aceito receber comunicações sobre a formação e iniciativas relacionadas.</span>
                  </label>

                  <button
                    type="submit"
                    className="mt-7 w-full bg-[var(--accent)] text-black font-medium py-4 hover:bg-yellow-300 transition-colors inline-flex items-center justify-center gap-2"
                  >
                    Reservar <Icon name="arrow-right" className="w-4 h-4" />
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
