import { blogSectionLoadLabels } from '../shared/blog-section-texts.ts'
import type { BlogSection2Labels } from '@tc96/blocks/marketing/blog-section/blog-section-2/types'

const labels: BlogSection2Labels = {
  ...blogSectionLoadLabels,
  emptyDescription: 'As novas histórias aparecem aqui quando forem publicadas.',
  emptyTitle: 'Nenhuma história ainda',
  errorTitle: 'Não foi possível carregar as histórias',
  loading: 'Carregando histórias',
}

export const blogSection2PtBr = { labels }
