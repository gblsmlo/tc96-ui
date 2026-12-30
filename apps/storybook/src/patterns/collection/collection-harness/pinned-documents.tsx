import {
  Collection,
  type CollectionCellProps,
  type CollectionProps,
  type CollectionRecordProps,
  type CollectionSlotProps,
  collectionType,
  defineCollection,
  defineCollectionParts,
} from '@tc96/patterns'
import { Card, CardHeader, CardTitle } from '@tc96/primitives/card'
import {
  type DocumentRecord,
  initialDocuments,
  kindOptionOf,
} from '../fixtures/documents'

const pinnedDocumentsView = defineCollection({
  actions: {
    pin: { on: 'selection', when: { pinned: false } },
    unpin: { on: 'selection', when: { pinned: true } },
  },
  columns: [
    { grow: true, id: 'title', size: 320 },
    { id: 'kind', size: 160 },
  ],
  key: 'pinned-documents',
  labels: {
    actions: { pin: 'Fixar', unpin: 'Desafixar' },
    columns: { kind: 'Tipo', title: 'Título' },
  },
  layouts: { datatable: true, gallery: true },
  record: {
    key: 'id',
    label: 'title',
    stickyWhen: { pinned: true },
    type: collectionType<DocumentRecord>(),
  },
  selection: true,
  texts: { title: 'Documentos' },
})

type PinnedDocumentsView = typeof pinnedDocumentsView

function TitleCell({ record }: CollectionCellProps<PinnedDocumentsView>) {
  return <span className="truncate font-medium">{record.title}</span>
}

function KindCell({ record }: CollectionCellProps<PinnedDocumentsView>) {
  return <span className="truncate">{kindOptionOf(record.kind).label}</span>
}

function DocumentCard({ record }: CollectionRecordProps<PinnedDocumentsView>) {
  return (
    <Card render={<article aria-label={record.title} />}>
      <CardHeader>
        <CardTitle render={(heading) => <h3 {...heading} />}>
          {record.title}
        </CardTitle>
      </CardHeader>
    </Card>
  )
}

function PinnedStrip({
  records,
  state,
}: CollectionSlotProps<PinnedDocumentsView>) {
  if (state.layout !== 'gallery') return null
  return (
    <section aria-label="Fixados" data-slot="pinned-strip">
      {records
        .filter((record) => record.pinned)
        .map((record) => record.title)
        .join(', ')}
    </section>
  )
}

const pinnedDocumentsParts = defineCollectionParts(pinnedDocumentsView, {
  cells: { kind: KindCell, title: TitleCell },
  records: { gallery: DocumentCard },
  slots: { beforeRecords: PinnedStrip },
})

type PinnedDocumentsProps = Omit<
  CollectionProps<PinnedDocumentsView>,
  'definition' | 'parts' | 'records'
>

export function PinnedDocuments(props: PinnedDocumentsProps) {
  return (
    <div className="flex h-80 flex-col">
      <Collection
        locale="pt-BR"
        {...props}
        definition={pinnedDocumentsView}
        parts={pinnedDocumentsParts}
        records={initialDocuments}
      />
    </div>
  )
}

export const pinnedTitles = initialDocuments
  .filter((record) => record.pinned)
  .map((record) => record.title)
