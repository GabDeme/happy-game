import Hero from "../shared/Hero";
export default function ContactHero() {
  return (
    <Hero image="/images/heros/contact-hero.png">
      <h1 className="text-[clamp(1.8rem,5vw,3.75rem)] leading-none">Contato</h1>
      <p>
        Tem uma dúvida, sugestão ou ideia? Preencha os campos abaixo e fale com
        o estúdio.
      </p>
    </Hero>
  );
}
