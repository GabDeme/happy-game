"use client";

import { useEffect, useState } from "react";

// Busca os jogos na API simulada (public/data/jogos.json).
export function useJogos() {
  const [jogos, setJogos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    // Cancela a requisição se o componente sair da tela.
    const controller = new AbortController();

    async function buscarJogos() {
      try {
        const resposta = await fetch("/data/jogos.json", {
          signal: controller.signal,
        });

        if (!resposta.ok) {
          throw new Error(`Erro HTTP ${resposta.status}`);
        }

        const dados = await resposta.json();
        setJogos(
          dados.map((jogo) => ({
            slug: jogo.slug,
            name: jogo.nome,
            subtitle: jogo.subtitulo,
            genre: jogo.genero,
            style: jogo.estilo,
            platform: jogo.plataforma,
            status: jogo.status,
            image: jogo.imagem.replace("/imagens/", "/images/"),
            logo: jogo.logo.replace("/imagens/", "/images/"),
            alt: jogo.alt,
            short: jogo.descricaoCurta,
            description: jogo.descricao,
            classification: jogo.classificacao,
            rating: jogo.nota,
            observation: jogo.observacao,
          })),
        );
      } catch (e) {
        if (e.name === "AbortError") return;
        setErro("Não foi possível carregar os jogos.");
      }

      setCarregando(false);
    }

    buscarJogos();

    return () => controller.abort();
  }, []);

  return { jogos, carregando, erro };
}
