"use client";

import Link from "next/link";
import { useState } from "react";
import GamesCatalogSection from "../../components/jogos/GamesCatalogSection";
import GamesCTA from "../../components/jogos/GamesCTA";
<<<<<<< Updated upstream
import GamesFAQSection from "../../components/jogos/GamesFAQSection";
=======
import GamesFAQ from "../../components/jogos/GamesFAQ";
>>>>>>> Stashed changes
import GamesHero from "../../components/jogos/GamesHero";
import { useJogos } from "../../hooks/useJogos";

export default function Jogos() {
  const { jogos, carregando, erro } = useJogos();
  const [sorted, setSorted] = useState(false);
  const list = sorted
    ? [...jogos].sort(
<<<<<<< Updated upstream
      (a, b) =>
        (parseFloat(b.rating?.replace(",", ".")) || -1) -
        (parseFloat(a.rating?.replace(",", ".")) || -1),
    )
    : jogos;

  return
  <>
    {/* -----------------------------------------
      Hero
    ----------------------------------------- */}
    <GamesHero />

    {/* -----------------------------------------
      Lista de jogos da API
    ----------------------------------------- */}
    <GamesCatalogSection
      list={list}
      loading={carregando}
      error={erro}
      sorted={sorted}
      onToggleSort={() => setSorted(!sorted)}
    />

    {/* -----------------------------------------
      Chamada para ação
    ----------------------------------------- */}
    <GamesCTA />

    {/* -----------------------------------------
      Perguntas frequentes
    ----------------------------------------- */}
    <GamesFAQSection />
  </>
=======
        (a, b) =>
          (parseFloat(b.rating?.replace(",", ".")) || -1) -
          (parseFloat(a.rating?.replace(",", ".")) || -1),
      )
    : jogos;

  return (
    <>
      {/* -----------------------------------------
      Hero
    ----------------------------------------- */}
      <GamesHero />

      {/* -----------------------------------------
      Lista de jogos da API
    ----------------------------------------- */}
      <GamesCatalogSection
        list={list}
        loading={carregando}
        error={erro}
        sorted={sorted}
        onToggleSort={() => setSorted(!sorted)}
      />

      {/* -----------------------------------------
      Chamada para ação
    ----------------------------------------- */}
      <GamesCTA />

      {/* -----------------------------------------
      Perguntas frequentes
    ----------------------------------------- */}
      <GamesFAQ />
    </>
  );
>>>>>>> Stashed changes
}
