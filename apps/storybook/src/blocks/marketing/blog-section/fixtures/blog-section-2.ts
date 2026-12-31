import { gradientCover } from './covers.ts'

export const journal = {
  description:
    'Notas originais sobre experiência, lançamentos e estratégia para produtos que duram.',
  eyebrow: 'Diário de campo',
  title: 'Ideias e notas de campo.',
}

export const stories = [
  {
    category: 'Experiência',
    cover: gradientCover('#0f172a', '#334155', '#94a3b8'),
    href: '#sinais-de-interface',
    id: 'interface',
    kicker: 'Camada de clareza',
    title: 'Sinais de interface',
  },
  {
    category: 'Lançamentos',
    cover: gradientCover('#052e16', '#15803d', '#bef264'),
    href: '#rituais-de-entrega',
    id: 'shipping',
    kicker: 'Sala de construção',
    title: 'Rituais de entrega',
  },
  {
    category: 'Crescimento',
    cover: gradientCover('#431407', '#c2410c', '#fdba74'),
    href: '#ciclos-sem-codigo',
    id: 'growth',
    kicker: 'Mapa de escala',
    title: 'Ciclos sem código',
  },
]
