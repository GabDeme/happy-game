import FAQCard from "./FAQCard";

export default function FAQGrid({ faqs, title = "Perguntas frequentes" }) {
  const isLargeList = faqs.length > 3;
  return (
    <section className="mx-auto max-w-[980px] px-5 py-[65px]">
      <h2 className="mb-5 text-center text-[40px] leading-none max-sm:text-[30px]">
        {title}
      </h2>
      <div
        className={`grid gap-3 ${isLargeList ? "md:grid-cols-2" : "grid-cols-1"}`}
      >
        {faqs.map(({ question, answer }) => (
          <FAQCard key={question} question={question} answer={answer} />
        ))}
      </div>
    </section>
  );
}
