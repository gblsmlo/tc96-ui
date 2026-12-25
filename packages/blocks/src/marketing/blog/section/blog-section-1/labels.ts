import { defaultBlogSectionLoadLabels } from '../shared/labels'
import type { BlogSection1Labels } from './types'

export const defaultBlogSection1Labels: BlogSection1Labels = {
  ...defaultBlogSectionLoadLabels,
  emptyDescription: 'New posts appear here once they are published.',
  emptyTitle: 'No posts yet',
  errorTitle: 'Could not load the posts',
  loading: 'Loading posts',
  read: 'Read',
  readPost: (title) => `Read ${title}`,
  readingTime: (minutes) => `${minutes} min read`,
}
