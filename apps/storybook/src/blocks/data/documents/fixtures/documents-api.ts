import {
  type DocumentsRecord,
  documentsTypeOf,
  type DocumentsView,
  documentsViews,
  documentsViewTypes,
} from '@tc96/blocks/data/documents/documents-1'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { documents1DefinitionPtBr } from './documents-1-definition-texts.ts'
import { documents2DefinitionPtBr } from './documents-2-definition-texts.ts'
import { records, savedViews } from './documents.ts'

const documentsResource = {
  countedViews: ['all', ...documentsViews],
  directedSorts: ['newest', 'oldest'],
  fields: {
    creator: 'createdById',
    newest: ({ createdAt }) => -Date.parse(createdAt),
    oldest: 'createdAt',
    type: documentsTypeOf,
  },
  groups: { pinned: ['true', 'false'] },
  inView: (record, { view }) =>
    view === null ||
    (documentsViewTypes[view as DocumentsView] as readonly string[]).includes(
      documentsTypeOf(record),
    ),
  propsOf: (stored) => ({
    pinnedRecords: stored.filter(({ pinned }) => pinned),
  }),
  records,
  reduce: (stored, { action, ids }) =>
    action === 'pin' || action === 'unpin'
      ? stored.map((record) =>
          ids?.includes(record.id)
            ? { ...record, pinned: action === 'pin' }
            : record,
        )
      : undefined,
  sticky: ({ pinned }) => pinned,
  views: savedViews,
} satisfies Omit<CollectionResource<DocumentsRecord>, 'definition' | 'path'>

export const documentsTableResource: CollectionResource<DocumentsRecord> = {
  ...documentsResource,
  definition: documents1DefinitionPtBr,
  path: '/api/documents-1',
}

export const documentsGalleryResource: CollectionResource<DocumentsRecord> = {
  ...documentsResource,
  definition: documents2DefinitionPtBr,
  path: '/api/documents-2',
}
