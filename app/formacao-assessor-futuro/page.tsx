import { TopBar } from "./components/TopBar";
import { LaunchHero } from "./components/LaunchHero";
import { TransitionBand } from "./components/TransitionBand";
import { Hero } from "./components/Hero";
import { Section02Resultados } from "./components/Section02Resultados";
import { Section03Diferenciais } from "./components/Section03Diferenciais";
import { Section04Jornada } from "./components/Section04Jornada";
import { Section06Imersao } from "./components/Section06Imersao";
import { Interlude } from "./components/Interlude";
import { Section07CFP } from "./components/Section07CFP";
import { Section08Cronograma } from "./components/Section08Cronograma";
import { Section09FAQ } from "./components/Section09FAQ";
import { Section10Form } from "./components/Section10Form";
import { Footer } from "./components/Footer";

export const metadata = {
  title: "Formação Assessor do Futuro — XP Educação",
  description:
    "O método do XP Academy unido à plataforma XP Educação para formar, em escala, o assessor que o futuro vai exigir.",
};

export default function FormacaoAssessorFuturo() {
  return (
    <main className="min-h-screen">
      <TopBar />
      <LaunchHero />
      <TransitionBand />
      <div id="lp-original">
        <Hero />
        <Section02Resultados />
        <Section03Diferenciais />
        <Section04Jornada />
        <Section06Imersao />
        <Interlude />
        <Section07CFP />
        <Section08Cronograma />
        <Section09FAQ />
        <Section10Form />
      </div>
      <Footer />
    </main>
  );
}
