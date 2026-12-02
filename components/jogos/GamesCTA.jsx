import Button from "../shared/Button";
import CTASection from "../shared/CTASection";
export default function GamesCTA() {
  return (
    <CTASection>
      <h2 className="mb-5 text-[40px] leading-none max-sm:text-[30px]">
        Gostou do que viu?
      </h2>
      <p>
        Fale com a gente e acompanhe as novidades dos nossos próximos
        lançamentos.
      </p>
      <Button href="/contato" variant="primary" className="mt-5">
        Falar com o estúdio
      </Button>
    </CTASection>
  );
}
