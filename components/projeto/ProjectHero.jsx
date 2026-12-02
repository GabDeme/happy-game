import Hero from "../shared/Hero";
export default function ProjectHero() {
  return (
    <Hero image="/images/heros/project-hero.png">
      <h1 className="text-[clamp(1.8rem,5vw,3.75rem)] leading-none">
        Nosso Projeto
      </h1>
      <p className="mt-3">
        A história, a missão e a forma como a Little Comet Studio dá vida aos
        seus jogos.
      </p>
    </Hero>
  );
}
