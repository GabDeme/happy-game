import Breadcrumb from "../shared/Breadcrumb";
import GameDetailsCard from "./GameDetailsCard";

export default function GameDetailsGrid({ game, ...props }) {
  const score = Number.parseFloat(game.rating?.replace(",", ".")) || 0;
  const stars = Math.round(score / 2);
  return (
    <section className="comet-background bg-cover bg-center px-5 py-[65px]">
      <div className="mx-auto max-w-[1300px]">
        <Breadcrumb
          className="mb-7"
          items={[
            { label: "Início", href: "/" },
            { label: "Jogos", href: "/jogos" },
            { label: game.name },
          ]}
        />
        <GameDetailsCard game={game} {...props} />
        <div className="mt-8 text-center">
          {score > 0 ? (
            <div
              aria-label={`Avaliação ilustrativa: ${game.rating}`}
              className="inline-flex gap-1 rounded-2xl bg-surface px-6 py-3 text-5xl text-developing backdrop-blur"
            >
              {Array.from({ length: 5 }, (_, index) => (
                <span key={index}>{index < stars ? "★" : "☆"}</span>
              ))}
            </div>
          ) : (
            <p>Ainda sem avaliações</p>
          )}
        </div>
      </div>
    </section>
  );
}
