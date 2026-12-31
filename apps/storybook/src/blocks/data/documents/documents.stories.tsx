import {
  ArrowSquareOutIcon,
  BrowserIcon,
  CaretDownIcon,
  DownloadSimpleIcon,
  FileTextIcon,
  FilmSlateIcon,
  ImageSquareIcon,
  LinkSimpleIcon,
  NotepadIcon,
  NotePencilIcon,
  PencilSimpleIcon,
  SquaresFourIcon,
  TrashIcon,
  UploadSimpleIcon,
  UserCircleIcon,
  UsersIcon,
  WaveformIcon,
} from '@phosphor-icons/react'
import { propertyToneColor } from '@tc96/core/property-tone'
import {
  Collection,
  CollectionCaption,
  type CollectionCatalogOption,
  type CollectionCellProps,
  CollectionGalleryCard,
  CollectionListRow,
  type CollectionProps,
  type CollectionRecordView,
  DateProperty,
  defineCollectionParts,
  initialCollectionState,
  PersonProperty,
  SelectProperty,
} from '@tc96/patterns'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import { type ComponentType, useRef, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  applyRecordsAction,
  pageOfRecords,
} from '../shared/collection-records.ts'
import {
  documentAccessOptions,
  documentCounts,
  documentPeople,
  documentPinnedGroups,
  type DocumentRecord,
  documentRules,
  documents,
  documentSavedViews,
  type DocumentType,
} from './fixtures/documents.ts'
import { documents1Collection } from './fixtures/documents-1.ts'
import { documents2Collection } from './fixtures/documents-2.ts'

const typeAppearance = {
  audio: { icon: WaveformIcon, tone: 'success' },
  document: { icon: FileTextIcon, tone: 'info' },
  image: { icon: ImageSquareIcon, tone: 'purple' },
  link: { icon: BrowserIcon, tone: 'teal' },
  note: { icon: NotepadIcon, tone: 'warning' },
  video: { icon: FilmSlateIcon, tone: 'danger' },
} as const

function TypeIcon({ size, type }: { size: 'xl' | 'xs'; type: DocumentType }) {
  const { icon: Icon, tone } = typeAppearance[type]
  return (
    <IconFrame color={propertyToneColor[tone]} shape="rounded" size={size}>
      <Icon aria-hidden="true" />
    </IconFrame>
  )
}

interface CreatorProps {
  catalogs: { people?: readonly CollectionCatalogOption[] }
  labels: { columns: { createdBy: string } }
  record: DocumentRecord
  texts: { noCreator: string }
}

function Creator({ catalogs, labels, record, texts }: CreatorProps) {
  return (
    <PersonProperty
      ariaLabel={labels.columns.createdBy}
      options={(catalogs.people ?? []).map(({ id, imageUrl, label }) => ({
        imageUrl,
        label,
        value: id,
      }))}
      placeholder={texts.noCreator}
      value={record.createdById}
      variant="plain"
    />
  )
}

type DocumentCell = CollectionCellProps<typeof documents1Collection>

function NameCell({ labels, marks, record }: DocumentCell) {
  return (
    <Stack align="center" className="max-w-96 min-w-56" direction="row" gap="3">
      <TypeIcon size="xs" type={record.type} />
      <span className="sr-only">{labels.options.type[record.type]}</span>
      <Stack align="center" className="min-w-0 gap-1.5" direction="row" gap="0">
        <Text
          foreground="inherit"
          leading="none"
          size="sm"
          truncate
          weight="medium"
        >
          {record.name}
        </Text>
        {marks}
      </Stack>
    </Stack>
  )
}

function SizeCell({ record, texts }: DocumentCell) {
  return (
    <Text
      className="tabular-nums"
      foreground={record.size ? 'inherit' : 'muted'}
      leading="none"
      size="sm"
    >
      {record.size ?? texts.noSize}
    </Text>
  )
}

function AccessCell({ labels, record }: DocumentCell) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.access}
      options={documentAccessOptions}
      value={record.access}
      variant="plain"
    />
  )
}

function CreatedAtCell({
  labels,
  locale,
  record,
  texts,
  timeZone,
}: DocumentCell) {
  return (
    <DateProperty
      ariaLabel={labels.columns.createdAt}
      labels={{ fallback: texts.noDate }}
      locale={locale}
      timeZone={timeZone}
      value={record.createdAt}
      variant="plain"
    />
  )
}

interface DocumentCardProps extends CollectionRecordView, CreatorProps {
  texts: CreatorProps['texts'] & { access: { shared: string } }
}

function DocumentCard(props: DocumentCardProps) {
  const { record, texts } = props
  return (
    <CollectionGalleryCard
      {...props}
      caption={
        <Stack align="center" className="min-w-0" direction="row" gap="1">
          {record.access === 'shared' ? (
            <UsersIcon
              aria-label={texts.access.shared}
              className="size-3.5 shrink-0"
              role="img"
            />
          ) : null}
          <Text foreground="inherit" size="sm" truncate>
            <CollectionCaption
              parts={[
                record.excerpt ?? record.site ?? record.size,
                record.linkedTo,
              ].filter(Boolean)}
            />
          </Text>
        </Stack>
      }
      footer={<Creator {...props} />}
      media={
        <div className="flex aspect-video shrink-0 items-center justify-center overflow-hidden bg-muted">
          {record.previewUrl ? (
            <img
              alt=""
              className="size-full object-cover"
              loading="lazy"
              src={record.previewUrl}
            />
          ) : (
            <TypeIcon size="xl" type={record.type} />
          )}
        </div>
      }
    />
  )
}

function DocumentRow(props: CollectionRecordView & { record: DocumentRecord }) {
  return (
    <CollectionListRow
      {...props}
      leading={<TypeIcon size="xs" type={props.record.type} />}
    />
  )
}

interface CreateMenuProps {
  pending: boolean
  report: (
    action:
      | { event: 'upload'; payload: readonly File[]; type: 'event' }
      | { option: string; type: 'create' },
  ) => void
  texts: {
    create: string
    createOptions: { link: string; note: string; page: string }
    upload: string
  }
}

function CreateMenu({ pending, report, texts }: CreateMenuProps) {
  const input = useRef<HTMLInputElement>(null)
  return (
    <>
      <Menu>
        <MenuTrigger
          disabled={pending}
          render={
            <ToolbarButton
              disabled={pending}
              render={<Button type="button" />}
            />
          }
        >
          {texts.create}
          <CaretDownIcon aria-hidden="true" />
        </MenuTrigger>
        <MenuPopup align="end">
          <MenuItem onClick={() => report({ option: 'page', type: 'create' })}>
            <FileTextIcon aria-hidden="true" />
            {texts.createOptions.page}
          </MenuItem>
          <MenuItem onClick={() => report({ option: 'note', type: 'create' })}>
            <NotePencilIcon aria-hidden="true" />
            {texts.createOptions.note}
          </MenuItem>
          <MenuItem onClick={() => report({ option: 'link', type: 'create' })}>
            <LinkSimpleIcon aria-hidden="true" />
            {texts.createOptions.link}
          </MenuItem>
          <MenuSeparator />
          <MenuItem onClick={() => input.current?.click()}>
            <UploadSimpleIcon aria-hidden="true" />
            {texts.upload}
          </MenuItem>
        </MenuPopup>
      </Menu>
      <input
        hidden
        multiple
        onChange={(event) => {
          const files = Array.from(event.target.files ?? [])
          event.target.value = ''
          if (files.length > 0)
            report({ event: 'upload', payload: files, type: 'event' })
        }}
        ref={input}
        tabIndex={-1}
        type="file"
      />
    </>
  )
}

const documentIcons = {
  all: SquaresFourIcon,
  creator: UserCircleIcon,
  delete: TrashIcon,
  documents: FileTextIcon,
  download: DownloadSimpleIcon,
  links: BrowserIcon,
  media: ImageSquareIcon,
  notes: NotepadIcon,
  open: ArrowSquareOutIcon,
  rename: PencilSimpleIcon,
  share: UsersIcon,
  type: FileTextIcon,
}

const documentCells = {
  access: AccessCell,
  createdAt: CreatedAtCell,
  createdBy: Creator,
  name: NameCell,
  size: SizeCell,
}

const documents1Parts = defineCollectionParts(documents1Collection, {
  cells: documentCells,
  icons: documentIcons,
  records: { gallery: DocumentCard, list: DocumentRow },
  slots: { toolbarEnd: CreateMenu },
})

const documents2Parts = defineCollectionParts(documents2Collection, {
  cells: {
    ...documentCells,
    type: ({ labels, record }) => labels.options.type[record.type],
  },
  icons: documentIcons,
  records: { gallery: DocumentCard, list: DocumentRow },
  slots: { toolbarEnd: CreateMenu },
})

function useDocuments<D extends CollectionDefinition>(
  definition: D,
  sample: readonly DocumentRecord[],
) {
  const [state, setState] = useState(() => initialCollectionState(definition))
  const [records, setRecords] = useState(sample)
  const rules = { ...documentRules, definition }
  const { page, ...shown } = pageOfRecords(records, state, rules)
  return {
    apply: (action: object) =>
      setRecords((current) => applyRecordsAction(current, action, rules)),
    setState,
    shown: { ...shown, state: { ...state, page } },
  }
}

/** The notes, the pages, the links and the files of a team in one list, with the pinned ones first. */
const meta = preview.meta({
  component: Collection as ComponentType<{ locale?: string }>,
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: { disable: true },
    docs: { source: { inlineLimit: 600 } },
    layout: 'padded',
  },
  title: 'Blocks/Data/Documents',
})

/** For documents a person selects to download, share or delete, in a table that keeps the pinned rows at the top, or in a gallery. */
export const Documents1 = meta
  .type<{ args: CollectionProps<typeof documents1Collection> }>()
  .story({
    args: {
      catalogs: {
        people: documentPeople,
        pinnedGroups: documentPinnedGroups,
      },
      counts: documentCounts,
      definition: documents1Collection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: documents1Parts,
      records: documents,
      savedViews: documentSavedViews,
    },
    name: 'Documents1',
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, setState, shown } = useDocuments(
        documents1Collection,
        args.records,
      )
      return (
        <Collection
          {...args}
          {...shown}
          onAction={(action) => {
            apply(action)
            onAction?.(action)
          }}
          onStateChange={(next, change) => {
            const saved = documentSavedViews.find(
              ({ id }) =>
                change.type === 'savedView' && id === change.savedViewId,
            )
            setState(
              saved
                ? {
                    ...initialCollectionState(documents1Collection),
                    ...saved.settings,
                    savedViewId: saved.id,
                  }
                : next,
            )
            onStateChange?.(next, change)
          }}
        />
      )
    },
  })

/** For documents a person finds by their preview, in a gallery where each card has its own menu. */
export const Documents2 = meta
  .type<{ args: CollectionProps<typeof documents2Collection> }>()
  .story({
    args: {
      catalogs: {
        people: documentPeople,
        pinnedGroups: documentPinnedGroups,
      },
      counts: documentCounts,
      definition: documents2Collection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: documents2Parts,
      records: documents,
      savedViews: documentSavedViews,
    },
    name: 'Documents2',
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, setState, shown } = useDocuments(
        documents2Collection,
        args.records,
      )
      return (
        <Collection
          {...args}
          {...shown}
          onAction={(action) => {
            apply(action)
            onAction?.(action)
          }}
          onStateChange={(next, change) => {
            const saved = documentSavedViews.find(
              ({ id }) =>
                change.type === 'savedView' && id === change.savedViewId,
            )
            setState(
              saved
                ? {
                    ...initialCollectionState(documents2Collection),
                    ...saved.settings,
                    savedViewId: saved.id,
                  }
                : next,
            )
            onStateChange?.(next, change)
          }}
        />
      )
    },
  })
