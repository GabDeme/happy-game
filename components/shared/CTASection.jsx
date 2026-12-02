export default function CTASection({ children, className = "" }) {
  return (
    <section
      className={`bg-[url('/images/backgrounds/fundo-espacial.png')] bg-cover bg-center px-5 py-[65px] text-center ${className}`}
    >
      {children}
    </section>
  );
}
