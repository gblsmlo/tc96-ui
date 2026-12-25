import { defaultBlogSectionLoadLabels } from '../shared/labels'
import type { BlogSection2Labels } from './types'

export const defaultBlogSection2Labels: BlogSection2Labels = {
  ...defaultBlogSectionLoadLabels,
  emptyDescription: 'New stories appear here once they are published.',
  emptyTitle: 'No stories yet',
  errorTitle: 'Could not load the stories',
  loading: 'Loading stories',
}
