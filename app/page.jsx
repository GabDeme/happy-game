"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import FAQGrid from "../components/shared/FAQGrid";
import StudioIntroSection from "../components/home/StudioIntroSection";
import FeaturedGameSection from "../components/home/FeaturedGameSection";
import HomeGamesSection from "../components/home/HomeGamesSection";
import HomeCTA from "../components/home/HomeCTA";
import HomeHero from "../components/home/HomeHero";
import { useJogos } from "../hooks/useJogos";

export default function Home() {
  const { jogos, carregando, erro } = useJogos();
  const [selectedGame, setSelectedGame] = useState(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!selectedGame) return;
    closeButtonRef.current?.focus();
    function onEscape(event) {
      if (event.key === "Escape") setSelectedGame(null);
    }
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [selectedGame]);

  return (
    <>
      {/* -----------------------------------------
        Hero
      ----------------------------------------- */}
      <HomeHero />

      {/* -----------------------------------------
        Apresentação do estúdio
      ----------------------------------------- */}
      <StudioIntroSection />

      {/* -----------------------------------------
        Jogo em destaque
      ----------------------------------------- */}
      <FeaturedGameSection
        game={jogos.find((game) => game.slug === "lumenfall")}
        onOpen={setSelectedGame}
      >
        <h2 className="mb-5 text-[28px] leading-none">
          Uma pequena luz pode guiá-lo por um mundo muito maior.
        </h2>
        <p>
          Explore um mundo esquecido onde a luz está desaparecendo lentamente.
          Guie um pequeno viajante por ambientes coloridos, ruínas misteriosas e
          encontros inesperados em uma jornada de descoberta, curiosidade e
          busca por um caminho de volta para casa.
        </p>
      </FeaturedGameSection>

      {/* -----------------------------------------
        Jogos da API simulada
      ----------------------------------------- */}
      <HomeGamesSection
        games={jogos}
        loading={carregando}
        error={erro}
        selectedGame={selectedGame}
        closeButtonRef={closeButtonRef}
        onOpen={setSelectedGame}
        onClose={() => setSelectedGame(null)}
      />

      {/* -----------------------------------------
        Chamada para ação
      ----------------------------------------- */}
      <HomeCTA />

      {/* -----------------------------------------
        Perguntas frequentes
      ----------------------------------------- */}
      <FAQGrid
        faqs={[
          {
            question: "Como encontro informações sobre cada jogo?",
            answer:
              "Na listagem, selecione o botão de detalhes do jogo. Cada título possui uma página própria com descrição, gênero, plataforma, status, classificação indicativa e opção demonstrativa de compra para os jogos lançados.",
          },
          {
            question: "Por que os jogos são desenvolvidos para PC?",
            answer:
              "O PC foi escolhido como plataforma inicial por ser acessível e adequado ao escopo dos projetos independentes. Essa decisão pode ser revisada conforme os jogos evoluírem e novos públicos forem identificados.",
          },
          {
            question: "O catálogo já representa jogos finalizados?",
            answer:
              "O catálogo combina projetos lançados e projetos em desenvolvimento. As páginas de detalhes apresentam esse status com clareza, enquanto a compra faz parte de uma experiência demonstrativa desta fase do projeto.",
          },
        ]}
      />
    </>
  );
}
