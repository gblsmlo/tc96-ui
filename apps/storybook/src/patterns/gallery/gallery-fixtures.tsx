import { DotsThreeIcon } from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import {
  type CollectionDensity,
  type GalleryPageSize,
  GalleryView,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@tc96/primitives/card'
import { Separator } from '@tc96/primitives/separator'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import { useEffect, useState } from 'react'
import { sleep } from '../../test-utils/sleep'
import {
  type CollectionItem,
  collectionItems,
  createItemCollection,
} from '../collection/fixtures/default-collection'
import {
  type DocumentActions,
  renderDocumentCard,
} from '../collection/fixtures/document-renderers'
import {
  createDocumentCollection,
  initialDocuments,
} from '../collection/fixtures/documents'
import { RecordsPager } from '../collection/fixtures/records-pager'

export interface GalleryStoryArgs {
  action: boolean
  columns?: 3 | 4
  density: CollectionDensity
  descriptionLines: number
  empty?: boolean
  emptyMessage: string
  eyebrow: boolean
  footer: boolean
  loading?: boolean
  pageSize?: GalleryPageSize
  titleLines: 1 | 2
}

export const galleryArgs: GalleryStoryArgs = {
  action: true,
  density: 'comfortable',
  descriptionLines: 2,
  emptyMessage: 'Nenhum registro para exibir.',
  eyebrow: true,
  footer: true,
  titleLines: 1,
}

export const LOAD_DELAY = 2000

export const GalleryCanvas: Decorator = (Story) => (
  <div className="w-full max-w-5xl min-w-0 p-4">
    <Story />
  </div>
)

export const FixedGalleryCanvas: Decorator = (Story) => (
  <div className="h-160 w-full max-w-5xl min-w-0 overflow-auto p-4">
    <Story />
  </div>
)

export const galleryIn = (canvasElement: HTMLElement) => {
  const gallery = canvasElement.querySelector<HTMLElement>(
    '[data-slot="gallery-view"]',
  )
  if (!gallery) throw new Error('The story did not render the gallery.')
  return gallery
}

function useSimulatedLoading(delay: number | undefined) {
  const [loading, setLoading] = useState(delay !== undefined)

  useEffect(() => {
    if (delay === undefined) return
    let active = true
    sleep(delay).then(() => {
      if (active) setLoading(false)
    })
    return () => {
      active = false
    }
  }, [delay])

  return loading
}

type CardControls = Pick<
  GalleryStoryArgs,
  | 'action'
  | 'density'
  | 'descriptionLines'
  | 'eyebrow'
  | 'footer'
  | 'titleLines'
>

const descriptionClamp = [
  'hidden',
  'line-clamp-1',
  'line-clamp-2',
  'line-clamp-3',
  'line-clamp-4',
] as const

function SampleCard({
  action,
  density,
  descriptionLines,
  eyebrow,
  footer,
  record,
  titleLines,
}: Readonly<CardControls & { record: CollectionItem }>) {
  const compact = density === 'compact'

  return (
    <Card className="h-full min-h-52" render={<article />}>
      <CardHeader className={compact ? 'p-4' : undefined}>
        {eyebrow || action ? (
          <div className="flex min-w-0 items-center justify-between gap-2">
            {eyebrow ? (
              <Text foreground="muted" size="xs">
                Categoria
              </Text>
            ) : (
              <span />
            )}
            {action ? (
              <Button
                aria-label={`Ações de ${record.title}`}
                size="icon-sm"
                variant="ghost"
              >
                <DotsThreeIcon aria-hidden="true" />
              </Button>
            ) : null}
          </div>
        ) : null}
        <CardTitle
          className={titleLines === 2 ? 'line-clamp-2' : 'truncate'}
          render={(props) => <h2 {...props} />}
        >
          {titleLines === 2
            ? `${record.title}, com um título longo o bastante para ocupar duas linhas`
            : record.title}
        </CardTitle>
        {descriptionLines > 0 ? (
          <CardDescription
            className={descriptionClamp[Math.min(descriptionLines, 4)]}
          >
            Descrição do registro, longa o bastante para ocupar as linhas que o
            card mostra antes de cortar o texto com reticências, e mais algumas
            palavras para chegar à quarta linha do card.
          </CardDescription>
        ) : null}
      </CardHeader>
      {footer ? (
        <>
          <Separator className="mt-auto" />
          <CardFooter
            className={
              compact
                ? 'justify-between gap-3 px-4 py-3'
                : 'justify-between gap-3'
            }
          >
            <Text foreground="muted" size="xs">
              Atualizado hoje
            </Text>
            <Text foreground="muted" size="xs">
              Ana Souza
            </Text>
          </CardFooter>
        </>
      ) : null}
    </Card>
  )
}

export const ComposedGallery = ({
  action,
  columns,
  density,
  descriptionLines,
  empty,
  emptyMessage,
  eyebrow,
  footer,
  loading,
  pageSize,
  titleLines,
}: Readonly<GalleryStoryArgs>) => (
  <GalleryView<CollectionItem>
    collection={createItemCollection(
      empty ? [] : collectionItems.slice(0, pageSize),
    )}
    columns={columns}
    emptyMessage={emptyMessage}
    loading={loading}
    loadingAnatomy={{
      action,
      density,
      descriptionLines,
      eyebrow,
      footer,
      titleLines,
    }}
    loadingLabel="Carregando registro"
    pageSize={pageSize}
    renderRecord={(record) => (
      <SampleCard
        action={action}
        density={density}
        descriptionLines={descriptionLines}
        eyebrow={eyebrow}
        footer={footer}
        record={record}
        titleLines={titleLines}
      />
    )}
  />
)

export const DOCUMENTS_PAGE_SIZE = 9

const ignore = () => undefined

const noActions: DocumentActions = {
  onArchive: ignore,
  onOpen: ignore,
  onTogglePin: ignore,
}

export function DocumentsGallery({
  loadingFor,
}: Readonly<{ loadingFor?: number }>) {
  const loading = useSimulatedLoading(loadingFor)
  const [page, setPage] = useState(1)
  const pageCount = Math.ceil(initialDocuments.length / DOCUMENTS_PAGE_SIZE)
  const pageOfDocuments = initialDocuments.slice(
    (page - 1) * DOCUMENTS_PAGE_SIZE,
    page * DOCUMENTS_PAGE_SIZE,
  )

  return (
    <div className="grid gap-3">
      <GalleryView
        collection={createDocumentCollection(pageOfDocuments)}
        emptyMessage="Nenhum documento para exibir."
        loading={loading}
        loadingAnatomy={{
          action: true,
          density: 'compact',
          descriptionLines: 3,
        }}
        loadingLabel="Carregando documento"
        pageSize={DOCUMENTS_PAGE_SIZE}
        renderRecord={renderDocumentCard(noActions)}
      />
      {loading ? null : (
        <RecordsPager
          label="Paginação de documentos"
          onPageChange={setPage}
          page={page}
          pageCount={pageCount}
        />
      )}
    </div>
  )
}

export const BoundedGallery = ({
  pinnedId,
}: Readonly<{ pinnedId?: string }>) => (
  <div className={cn('flex flex-col gap-3', pinnedId ? 'h-[40rem]' : 'h-96')}>
    <GalleryView
      getRecordPinned={
        pinnedId === undefined ? undefined : ({ id }) => id === pinnedId
      }
      collection={createDocumentCollection(
        initialDocuments.slice(0, DOCUMENTS_PAGE_SIZE),
      )}
      pageSize={DOCUMENTS_PAGE_SIZE}
      renderRecord={renderDocumentCard(noActions)}
    />
    <RecordsPager
      label="Paginação de documentos"
      onPageChange={ignore}
      page={1}
      pageCount={2}
    />
  </div>
)
