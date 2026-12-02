import Breadcrumb from "../shared/Breadcrumb";
import Button from "../shared/Button";
import GameCatalogGrid from "./GameCatalogGrid";

export default function GamesCatalogSection({
  list,
  loading,
  error,
  sorted,
  onToggleSort,
}) {
  return (
    <section className="mx-auto max-w-[1300px] px-5 py-[65px]">
      <Breadcrumb
        className="mb-8"
        items={[{ label: "Início", href: "/" }, { label: "Jogos" }]}
      />
      <div className="text-center">
        <h2 className="mb-5 text-[40px] leading-none max-sm:text-[30px]">
          Nossos jogos e para quem são eles
        </h2>
        <p>
          Jogos pensados para caber no dia a dia de quem joga. Experiências
          leves para fãs do estilo de jogos que mais cresce, indie!
          <br />
          Seja uma aventura contemplativa em 3D ou um quebra-cabeça em 2D, a
          ideia é a mesma: explore esses mundos incríveis. Abra os detalhes de
          cada jogo para ver o gênero, a história e a plataforma.
        </p>
        <Button className="my-10" onClick={onToggleSort}>
          {sorted ? "Voltar à ordem original" : "Ordenar por avaliação"}
        </Button>
      </div>
      {loading && (
        <p role="status" className="text-center">
          Carregando jogos...
        </p>
      )}
      {error && (
        <p role="alert" className="text-center">
          {error}
        </p>
      )}
      {!loading && !error && <GameCatalogGrid games={list} />}
    </section>
  );
}
