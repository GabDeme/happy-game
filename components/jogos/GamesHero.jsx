import Hero from "../shared/Hero";
export default function GamesHero() {
  return (
    <Hero image="/images/heros/games-hero.png">
      <h1 className="text-[clamp(1.8rem,5vw,3.75rem)] leading-none">
        Catálogo de Jogos
      </h1>
      <p className="mt-2">
        Um dossiê com tudo que já criamos e o que ainda está em órbita.
      </p>
    </Hero>
  );
}
