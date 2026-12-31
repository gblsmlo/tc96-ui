import { blogSectionLoadLabels } from './blog-section/shared/blog-section'

export const blogSection1Labels = {
  ...blogSectionLoadLabels,
  emptyDescription: 'Os novos posts aparecem aqui quando forem publicados.',
  emptyTitle: 'Nenhum post ainda',
  errorTitle: 'Não foi possível carregar os posts',
  loading: 'Carregando posts',
  read: 'Ler',
  readPost: (title: string) => `Ler ${title}`,
  readingTime: (minutes: number) => `${minutes} min de leitura`,
}

export const blogSection2Labels = {
  ...blogSectionLoadLabels,
  emptyDescription: 'As novas histórias aparecem aqui quando forem publicadas.',
  emptyTitle: 'Nenhuma história ainda',
  errorTitle: 'Não foi possível carregar as histórias',
  loading: 'Carregando histórias',
}
