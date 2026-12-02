import ProjectHero from "../../components/projeto/ProjectHero";
import ProjectCTA from "../../components/projeto/ProjectCTA";
import ProjectOriginSection from "../../components/projeto/ProjectOriginSection";
import ProjectMissionSection from "../../components/projeto/ProjectMissionSection";
import ProjectPrinciplesSection from "../../components/projeto/ProjectPrinciplesSection";
import ProjectFAQSection from "../../components/projeto/ProjectFAQSection";

export default function Projeto() {
  const principios = [
    [
      "Pequeno por escolha",
      "Preferimos jogos enxutos e bem-acabados a produções gigantes e inacabadas. Escala não é prioridade, experiência é.",
    ],
    [
      "Gêneros sem fronteira",
      "Não nos prendemos a um único estilo. Já exploramos aventura, puzzle e plataforma — e pretendemos continuar experimentando.",
    ],
    [
      "Personalidade em primeiro lugar",
      "Arte, trilha sonora e narrativa caminham juntas desde o início de cada projeto, assim cada jogo se torna único e reconhecível.",
    ],
    [
      "Feito com calma",
      "Preferimos lançar um jogo bem polido a lançar rápido. Cada título passa por várias rodadas de testes antes de chegar aos jogadores.",
    ],
  ];
  return
  <>
    {/* -----------------------------------------
      Hero
    ----------------------------------------- */}
    <ProjectHero />

    {/* -----------------------------------------
      Origem do projeto
    ----------------------------------------- */}
    <ProjectOriginSection />

    {/* -----------------------------------------
      Missão
    ----------------------------------------- */}
    <ProjectMissionSection />

    {/* -----------------------------------------
      Princípios de criação
    ----------------------------------------- */}
    <ProjectPrinciplesSection principles={principios} />

    {/* -----------------------------------------
      Chamada para ação
    ----------------------------------------- */}
    <ProjectCTA />

    {/* -----------------------------------------
      Perguntas frequentes
    ----------------------------------------- */}
    <ProjectFAQSection />

  </>
}
