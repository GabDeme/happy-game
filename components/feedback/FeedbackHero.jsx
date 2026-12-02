import Hero from "../shared/Hero";
export default function FeedbackHero() {
  return (
    <Hero image="/images/heros/feedback-hero.png">
      <h1 className="text-[clamp(1.8rem,5vw,3.75rem)] leading-none">
        Mensagem enviada!
      </h1>
      <p className="mt-2">
        Obrigado por entrar em contato com a Little Comet Studio.
      </p>
    </Hero>
  );
}
