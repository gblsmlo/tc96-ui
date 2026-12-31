import { gradientCover } from './covers.ts'

export const blog = {
  description:
    'Novidades do produto, relatos de engenharia e notas de design do nosso time.',
  eyebrow: 'Blog',
  title: 'Notícias, ideias e notas de campo',
}

export const posts = [
  {
    author: { initials: 'MS', name: 'Marina Souza', role: 'Líder de produto' },
    cover: gradientCover('#1e1b4b', '#4f46e5', '#a5b4fc'),
    excerpt:
      'Um motor de quadros refeito e visões salvas que lembram como você trabalha.',
    href: '#novidades-da-versao-3-2',
    id: 'release',
    publishedOn: { day: 28, month: 5, year: 2026 },
    readingMinutes: 5,
    title: 'O que há de novo na versão 3.2',
  },
  {
    author: {
      initials: 'LP',
      name: 'Leonardo Prado',
      role: 'Engenheiro de plataforma',
    },
    cover: gradientCover('#3b0764', '#be185d', '#fb7185'),
    excerpt:
      'Como encontramos o custo da partida a frio e o reduzimos sem reescrever nada.',
    href: '#partida-a-frio',
    id: 'latency',
    publishedOn: { day: 21, month: 5, year: 2026 },
    readingMinutes: 8,
    title: 'Reduzindo a latência da partida a frio',
  },
  {
    author: { initials: 'NV', name: 'Nara Vale', role: 'Design systems' },
    cover: gradientCover('#f97316', '#d946ef', '#06b6d4'),
    excerpt:
      'Por que refizemos a paleta a partir das razões de contraste, e não dos valores em hex.',
    href: '#sistema-de-cores',
    id: 'color',
    publishedOn: { day: 14, month: 5, year: 2026 },
    readingMinutes: 6,
    title: 'Repensando nosso sistema de cores',
  },
]
