import type { BlogSection1Post } from '@tc96/blocks/marketing/blog-section/blog-section-1'
import { gradientCover } from './covers.ts'

export const posts: BlogSection1Post[] = [
  {
    author: { name: 'Marina Souza', role: 'Líder de produto' },
    cover: { src: gradientCover('#1e1b4b', '#4f46e5', '#a5b4fc') },
    excerpt:
      'Um motor de quadros refeito e visões salvas que lembram como você trabalha.',
    href: '#novidades-da-versao-3-2',
    id: 'release',
    publishedAt: '2026-05-28',
    readingMinutes: 5,
    title: 'O que há de novo na versão 3.2',
  },
  {
    author: { name: 'Leonardo Prado', role: 'Engenheiro de plataforma' },
    cover: { src: gradientCover('#3b0764', '#be185d', '#fb7185') },
    excerpt:
      'Como encontramos o custo da partida a frio e o reduzimos sem reescrever nada.',
    href: '#partida-a-frio',
    id: 'latency',
    publishedAt: '2026-05-21',
    readingMinutes: 8,
    title: 'Reduzindo a latência da partida a frio',
  },
  {
    author: { name: 'Nara Vale', role: 'Design systems' },
    cover: { src: gradientCover('#f97316', '#d946ef', '#06b6d4') },
    excerpt:
      'Por que refizemos a paleta a partir das razões de contraste, e não dos valores em hex.',
    href: '#sistema-de-cores',
    id: 'color',
    publishedAt: '2026-05-14',
    readingMinutes: 6,
    title: 'Repensando nosso sistema de cores',
  },
]
