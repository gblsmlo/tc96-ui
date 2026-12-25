import type { BlogSectionLoadLabels } from './types'

export const defaultBlogSectionLoadLabels: Pick<
  BlogSectionLoadLabels,
  'errorDescription' | 'retry'
> = {
  errorDescription: 'Check your connection and try again.',
  retry: 'Try again',
}
