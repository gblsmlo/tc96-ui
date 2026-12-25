import type { BlogSectionLoadLabels } from '@tc96/blocks/marketing/blog/section/shared/types'

export const blogSectionLoadLabels: Pick<
  BlogSectionLoadLabels,
  'errorDescription' | 'retry'
> = {
  errorDescription: 'Verifique sua conexão e tente novamente.',
  retry: 'Tentar novamente',
}
