import Hero from "../shared/Hero";
export default function AcknowledgmentHero() {
  return (
    <Hero image="/images/heros/thanks-hero.png">
      <h1 className="text-[clamp(1.8rem,5vw,3.75rem)] leading-none">
        Agradecimento!
      </h1>
      <p className="mt-2">
        Sua compra demonstrativa foi confirmada. Boa viagem pelo universo do
        Little Comet Studio.
      </p>
    </Hero>
  );
}
