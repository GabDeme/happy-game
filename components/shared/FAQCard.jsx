export default function FAQCard({ question, answer }) {
  return (
    <details className="group overflow-hidden rounded-[10px] border border-whiteBorder20 bg-whiteSurface backdrop-blur-[10px]">
      <summary className="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-6 px-5 py-4 font-semibold marker:hidden">
        {question}
        <span
          aria-hidden="true"
          className="text-2xl text-comet group-open:hidden"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="hidden text-2xl text-comet group-open:block"
        >
          −
        </span>
      </summary>
      <p className="px-5 pb-5">{answer}</p>
    </details>
  );
}
