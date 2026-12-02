import Button from "../shared/Button";
import CTASection from "../shared/CTASection";
export default function ProjectCTA() {
  return (
    <CTASection>
      <h2 className="mb-5 text-[40px]">Quer ver esses princípios em ação?</h2>
      <p>Conheça os jogos que nasceram dessa forma de pensar.</p>
      <Button href="/jogos" variant="primary" className="mt-5">
        Explorar os jogos
      </Button>
    </CTASection>
  );
}
