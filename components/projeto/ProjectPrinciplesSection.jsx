export default function ProjectPrinciplesSection({ principles }) {
<<<<<<< Updated upstream
  return <section className="mx-auto max-w-[1120px] px-5 py-[65px] text-center"><h2 className="mb-5 text-[40px]">Como criamos nossos jogos</h2><p className="mb-8">Cada projeto da Little Comet Studio segue alguns princípios que guiam nossas decisões, do primeiro rascunho até o lançamento.</p><div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">{principles.map(([title, text]) => <article key={title} className="rounded-[20px] border border-whiteBorder20 bg-whiteSurface px-5 py-8 text-left backdrop-blur-[10px]"><h3 className="mb-5 text-xl">{title}</h3><p>{text}</p></article>)}</div></section>;
=======
  return (
    <section className="mx-auto max-w-[1120px] px-5 py-[65px] text-center">
      <h2 className="mb-5 text-[40px]">Como criamos nossos jogos</h2>
      <p className="mb-8">
        Cada projeto da Little Comet Studio segue alguns princípios que guiam
        nossas decisões, do primeiro rascunho até o lançamento.
      </p>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map(([title, text]) => (
          <article
            key={title}
            className="rounded-[20px] border border-whiteBorder20 bg-whiteSurface px-5 py-8 text-left backdrop-blur-[10px]"
          >
            <h3 className="mb-5 text-xl">{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
>>>>>>> Stashed changes
}
