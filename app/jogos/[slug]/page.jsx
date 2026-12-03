"use client";

<<<<<<< Updated upstream
import { useEffect, useRef, useState } from "react";
=======
import { useEffect, useState } from "react";
>>>>>>> Stashed changes
import GameDetailsHero from "../../../components/jogos/GameDetailsHero";
import GameDetailsGrid from "../../../components/jogos/GameDetailsGrid";
import OtherGamesSection from "../../../components/jogos/OtherGamesSection";
import PurchaseModal from "../../../components/jogos/PurchaseModal";
import { useJogos } from "../../../hooks/useJogos";

const heroBySlug = {
  lumenfall: "/images/heros/lumenfall-hero.jpg",
  "moss-mischief": "/images/heros/moss-mischief-hero.png",
  "pebble-tide": "/images/heros/pebble-tide-hero.png",
};
const formatPrice = (value) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function GameDetails({ params }) {
  const { jogos, carregando, erro } = useJogos();
  const [confirming, setConfirming] = useState(false);
<<<<<<< Updated upstream
  const confirmButtonRef = useRef(null);
  const cancelButtonRef = useRef(null);
=======
>>>>>>> Stashed changes
  const game = jogos.find((item) => item.slug === params.slug);

  useEffect(() => {
    if (!confirming) return;
<<<<<<< Updated upstream
    cancelButtonRef.current?.focus();
=======
>>>>>>> Stashed changes
    function closeOnEscape(event) {
      if (event.key === "Escape") setConfirming(false);
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
<<<<<<< Updated upstream
      confirmButtonRef.current?.focus();
=======
>>>>>>> Stashed changes
    };
  }, [confirming]);

  if (carregando)
    return (
      <div
        className="mx-auto min-h-screen max-w-[1300px] px-5 pt-40"
        role="status"
      >
        Carregando jogo...
      </div>
    );
  if (erro)
    return (
      <div
        className="mx-auto min-h-screen max-w-[1300px] px-5 pt-40"
        role="alert"
      >
        {erro}
      </div>
    );
  if (!game)
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
        <p className="text-[clamp(8rem,25vw,18rem)] font-bold leading-none text-comet">
          404
        </p>
        <p className="mt-6 text-xl">
          A página que você procura não foi encontrada.
        </p>
      </main>
    );

  const released = game.status === "Lançado";
  const regularPrice = 49.9;
  const now = new Date();
  const onSale =
    now >= new Date(2026, 10, 23) && now <= new Date(2026, 10, 30, 23, 59, 59);
  const finalPrice = onSale ? regularPrice * 0.5 : regularPrice;
  const otherGames = jogos.filter((item) => item.slug !== game.slug);
  const ageIcon = game.classification?.icone?.replace("/imagens/", "/images/");
  const classificationSummary =
    game.classification?.texto?.split(" — ")[1] || game.classification?.texto;

<<<<<<< Updated upstream
  return
  <>
=======
  return (
    <>
>>>>>>> Stashed changes
    {/* -----------------------------------------
      Hero do jogo
    ----------------------------------------- */}
    <GameDetailsHero game={game} image={heroBySlug[game.slug]} />

    {/* -----------------------------------------
      Informações e compra demonstrativa
    ----------------------------------------- */}
    <GameDetailsGrid
      game={game}
      released={released}
      ageIcon={ageIcon}
      classificationSummary={classificationSummary}
      onSale={onSale}
      regularPrice={regularPrice}
      finalPrice={finalPrice}
      formatPrice={formatPrice}
<<<<<<< Updated upstream
      confirmButtonRef={confirmButtonRef}
=======
>>>>>>> Stashed changes
      onConfirm={() => setConfirming(true)}
    />

    {/* -----------------------------------------
      Outros jogos
    ----------------------------------------- */}
    <OtherGamesSection games={otherGames} />

    {/* -----------------------------------------
      Modal de compra
    ----------------------------------------- */}
    {confirming && (
      <PurchaseModal
        game={game}
        finalPrice={finalPrice}
        formatPrice={formatPrice}
<<<<<<< Updated upstream
        cancelButtonRef={cancelButtonRef}
        onClose={() => setConfirming(false)}
      />
    )}
  </>
=======
        onClose={() => setConfirming(false)}
      />
    )}
    </>
  );
>>>>>>> Stashed changes
}
