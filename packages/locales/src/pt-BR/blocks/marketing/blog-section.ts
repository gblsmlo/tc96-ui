import { blogSectionLoadLabels } from './blog-section/shared/blog-section'
import type { BlogSection1Labels } from '@tc96/blocks/marketing/blog-section/blog-section-1/types'
import type { BlogSection2Labels } from '@tc96/blocks/marketing/blog-section/blog-section-2/types'

export const blogSection1Labels: BlogSection1Labels = {
  ...blogSectionLoadLabels,
  emptyDescription: 'Os novos posts aparecem aqui quando forem publicados.',
  emptyTitle: 'Nenhum post ainda',
  errorTitle: 'Não foi possível carregar os posts',
  loading: 'Carregando posts',
  read: 'Ler',
  readPost: (title) => `Ler ${title}`,
  readingTime: (minutes) => `${minutes} min de leitura`,
}

export const blogSection2Labels: BlogSection2Labels = {
  ...blogSectionLoadLabels,
  emptyDescription: 'As novas histórias aparecem aqui quando forem publicadas.',
  emptyTitle: 'Nenhuma história ainda',
  errorTitle: 'Não foi possível carregar as histórias',
  loading: 'Carregando histórias',
}
