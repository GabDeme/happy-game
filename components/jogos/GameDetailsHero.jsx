import Hero from "../shared/Hero";

export default function GameDetailsHero({ game, image }) {
  return (
    <Hero image={image} className="relative">
      <div className="absolute inset-0 bg-detailOverlay" />
      <div className="relative drop-shadow-[var(--cor-sombra-texto-jogo)]">
        <h1 className="sr-only">{game.name}</h1>
        <img
          src={game.logo}
          alt={`Logo ${game.name}`}
          className="mx-auto max-h-[180px] w-[min(600px,85vw)] object-contain"
        />
        <p className="mt-3 font-medium text-ink">{game.subtitle}</p>
      </div>
    </Hero>
  );
}
