export const games = [
  {
    slug: "lumenfall",
    name: "Lumenfall",
    image: "/images/game-images/lumenfall.jpg",
    logo: "/images/game-logos/lumenfall-logo.png",
    hero: "/images/heros/lumenfall-hero.jpg",
    genre: "Aventura / Exploração",
    style: "3D",
    status: "Em desenvolvimento",
    subtitle: "Uma jornada onde cada luz importa",
    short:
      "Explore um mundo esquecido onde a luz está desaparecendo lentamente.",
    description: [
      "Em Lumenfall, um pequeno viajante desperta em um mundo misterioso, onde a luz está desaparecendo lentamente e antigas construções escondem histórias esquecidas.",
      "Durante sua aventura, o jogador encontrará ambientes repletos de detalhes, criaturas inesperadas e enigmas que exigem observação e criatividade.",
    ],
    age: 10,
    rating: null,
    price: 49.9,
  },
  {
    slug: "moss-mischief",
    name: "Moss & Mischief",
    image: "/images/game-images/moss-mischief.jpg",
    logo: "/images/game-logos/moss-mischief-logo.png",
    hero: "/images/heros/moss-mischief-hero.png",
    genre: "Puzzle / Plataforma",
    style: "3D",
    status: "Lançado",
    subtitle: "Uma pequena aventura, uma grande confusão",
    short: "Ajude um sapo curioso a recuperar sua floresta.",
    description: [
      "Moss & Mischief acompanha um sapo curioso que precisa recuperar sua floresta depois que acontecimentos misteriosos começam a transformar o ambiente.",
      "Explore cenários coloridos, resolva quebra-cabeças e descubra caminhos secretos entre cogumelos gigantes.",
    ],
    age: 0,
    rating: 4,
    price: 49.9,
  },
  {
    slug: "pebble-tide",
    name: "Pebble & Tide",
    image: "/images/game-images/pebble-tide.jpg",
    logo: "/images/game-logos/pebble-tide-logo.png",
    hero: "/images/heros/pebble-tide-hero.png",
    genre: "Puzzle / Quebra-cabeça",
    style: "2D",
    status: "Lançado",
    subtitle: "O oceano guarda mais caminhos do que parece",
    short: "Observe as marés e descubra os segredos de um arquipélago.",
    description: [
      "Em Pebble & Tide, uma pequena criatura aventureira explora um arquipélago misterioso formado por ilhas, cavernas e passagens escondidas.",
      "Use as mudanças de maré para solucionar enigmas, alcançar novas regiões e atravessar obstáculos.",
    ],
    age: 0,
    rating: 5,
    price: 39.9,
  },
];

export function getGame(slug) {
  return games.find((game) => game.slug === slug);
}
export function salePrice(price) {
  const date = new Date();
  return date.getMonth() === 10 && date.getDate() >= 20 && date.getDate() <= 30
    ? price * 0.8
    : price;
}
