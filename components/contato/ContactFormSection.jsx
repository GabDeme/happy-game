import Breadcrumb from "../shared/Breadcrumb";
import ContactForm from "./ContactForm";

export default function ContactFormSection() {
  return (
    <section className="comet-background bg-cover bg-center px-5 py-[65px]">
      <div className="mx-auto max-w-[1300px]">
        <Breadcrumb
          className="mb-5 text-muted"
          items={[{ label: "Início", href: "/" }, { label: "Contato" }]}
        />
      </div>
      <div className="mx-auto w-full max-w-[650px] rounded-xl bg-whiteSurface p-[8%] backdrop-blur-[10px]">
        <h2 className="mb-5 text-center text-[40px]">Formulário.</h2>
        <ContactForm />
      </div>
    </section>
  );
}
