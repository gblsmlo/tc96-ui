import type { BlogSection2Story } from '@tc96/blocks/marketing/blog-section/blog-section-2'
import { gradientCover } from './covers.ts'

export const stories: BlogSection2Story[] = [
  {
    category: 'Experiência',
    cover: { src: gradientCover('#0f172a', '#334155', '#94a3b8') },
    href: '#sinais-de-interface',
    id: 'interface',
    kicker: 'Camada de clareza',
    title: 'Sinais de interface',
  },
  {
    category: 'Lançamentos',
    cover: { src: gradientCover('#052e16', '#15803d', '#bef264') },
    href: '#rituais-de-entrega',
    id: 'shipping',
    kicker: 'Sala de construção',
    title: 'Rituais de entrega',
  },
  {
    category: 'Crescimento',
    cover: { src: gradientCover('#431407', '#c2410c', '#fdba74') },
    href: '#ciclos-sem-codigo',
    id: 'growth',
    kicker: 'Mapa de escala',
    title: 'Ciclos sem código',
  },
]
