import Hero from "../shared/Hero";
export default function HomeHero() {
  return (
    <Hero image="/images/heros/home-hero.png">
      <h1 className="w-[min(92%,1100px)] text-[clamp(1.8rem,5vw,3.75rem)] leading-none">
        Pequenos Mundos.
        <br />
        Grandes Aventuras.
      </h1>
    </Hero>
  );
}
