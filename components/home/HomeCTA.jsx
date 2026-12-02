import Button from "../shared/Button";
import CTASection from "../shared/CTASection";
export default function HomeCTA() {
  return (
    <CTASection>
      <h2 className="mb-5 text-[40px] leading-none max-sm:text-[30px]">
        Pronto para sua próxima aventura?
      </h2>
      <p>Explore nossos jogos e descubra os mundos que estamos criando.</p>
      <Button href="/jogos" variant="primary" className="mt-5">
        Explorar os jogos
      </Button>
    </CTASection>
  );
}
