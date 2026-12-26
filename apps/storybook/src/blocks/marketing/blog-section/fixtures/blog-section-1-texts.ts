import { blogSectionLoadLabels } from '../shared/blog-section-texts.ts'
import type { BlogSection1Labels } from '@tc96/blocks/marketing/blog-section/blog-section-1/types'

const labels: BlogSection1Labels = {
  ...blogSectionLoadLabels,
  emptyDescription: 'Os novos posts aparecem aqui quando forem publicados.',
  emptyTitle: 'Nenhum post ainda',
  errorTitle: 'Não foi possível carregar os posts',
  loading: 'Carregando posts',
  read: 'Ler',
  readPost: (title) => `Ler ${title}`,
  readingTime: (minutes) => `${minutes} min de leitura`,
}

export const blogSection1PtBr = { labels }
