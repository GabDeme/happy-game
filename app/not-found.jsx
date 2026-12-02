export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <p className="text-[clamp(8rem,25vw,18rem)] font-bold leading-none text-comet">
        404
      </p>
      <p className="mt-6 text-xl">
        A página que você procura não foi encontrada.
      </p>
    </main>
  );
}
