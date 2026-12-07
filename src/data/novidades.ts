export type Novidade = {
  date: string; // AAAA-MM-DD
  title: string;
  emoji: string;
  items: string[];
};

// Mais recente primeiro. Para divulgar uma atualização, adicione um item no topo.
export const NOVIDADES: Novidade[] = [
  {
    date: "2026-10-11",
    title: "EduIA, o assistente de navegação",
    emoji: "🤖",
    items: ["Assistente que ajuda a encontrar aulas e ferramentas dentro do app."],
  },
  {
    date: "2026-10-10",
    title: "Comunidade e Desafios",
    emoji: "🤝",
    items: ["Mural para compartilhar conquistas.", "Desafios de economia entre amigos."],
  },
  {
    date: "2026-10-09",
    title: "Ferramentas financeiras",
    emoji: "🧮",
    items: [
      "Simulador de juros compostos.",
      "Comparador de renda fixa.",
      "Calculadora de independência financeira.",
      "Raio X Financeiro para acompanhar o orçamento.",
    ],
  },
  {
    date: "2026-10-08",
    title: "Trilha gamificada",
    emoji: "🎮",
    items: [
      "Trilha de aprendizado em níveis, com aulas curtas e quizzes.",
      "XP, ofensiva diária e conquistas.",
    ],
  },
];

export function formatNovidadeDate(date: string) {
  const [y, m, d] = date.split("-");
  return `${d}/${m}/${y}`;
}
