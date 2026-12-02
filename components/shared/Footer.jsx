import Link from "next/link";
/* -----------------------------------------
  Footer
----------------------------------------- */
export default function Footer() {
  return (
    <footer className="px-4 py-4 text-center">
      <img
        src="/images/logo.png"
        alt="Logo Little Comet Studio"
        className="mx-auto -mt-16 h-24"
      />
      <h2 className="font-display text-5xl leading-none">
        Little Comet
        <br />
        Studio
      </h2>
      <p>Um pequeno estúdio com grandes ideias.</p>
      <nav className="my-7 flex justify-center gap-5">
        <Link href="/">Início</Link>
        <Link href="/projeto">Projeto</Link>
        <Link href="/jogos">Jogos</Link>
        <Link href="/contato">Contato</Link>
      </nav>
      <div className="flex flex-col">
        <a href="mailto:contato@cometstudio.com">contato@cometstudio.com</a>
        <a href="mailto:marketing@cometstudio.com">marketing@cometstudio.com</a>
      </div>
      <p className="mt-5">Desenvolvido por: Gabriel da Silva Demétrio</p>
      <p className="mt-5 pb-6">© 2026 Little Comet Studio</p>
    </footer>
  );
}
