import {
  type DocumentsRecord,
  documentsTypeOf,
  type DocumentsView,
  documentsViews,
  documentsViewTypes,
} from '@tc96/blocks/data/documents/documents-1'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { records, savedViews } from './documents.ts'
import { documents1Definition } from '@tc96/blocks/data/documents/documents-1'
import { withTexts } from '@tc96/core/texts'
import {
  documents1Texts,
  documents2Texts,
} from '@tc96/locales/pt-BR/blocks/data/documents'
import { documents2Definition } from '@tc96/blocks/data/documents/documents-2'

const documentsResource = {
  countedViews: ['all', ...documentsViews],
  fields: {
    creator: 'createdById',
    newest: 'createdAt',
    oldest: 'createdAt',
    type: documentsTypeOf,
  },
  groups: { pinned: ['true', 'false'] },
  inView: (record, { view }) =>
    view === null ||
    (documentsViewTypes[view as DocumentsView] as readonly string[]).includes(
      documentsTypeOf(record),
    ),
  records,
  views: savedViews,
} satisfies Omit<CollectionResource<DocumentsRecord>, 'definition' | 'path'>

export const documentsTableResource: CollectionResource<DocumentsRecord> = {
  ...documentsResource,
  definition: withTexts(documents1Definition, documents1Texts),
  path: '/api/documents-1',
}

export const documentsGalleryResource: CollectionResource<DocumentsRecord> = {
  ...documentsResource,
  definition: withTexts(documents2Definition, documents2Texts),
  path: '/api/documents-2',
}
