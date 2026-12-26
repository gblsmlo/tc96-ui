'use client'

import {
  BrowserIcon,
  FileTextIcon,
  FilmSlateIcon,
  GlobeIcon,
  type Icon,
  ImageSquareIcon,
  LockSimpleIcon,
  NotepadIcon,
  PushPinIcon,
  UsersIcon,
  WarningCircleIcon,
  WaveformIcon,
} from '@phosphor-icons/react'
import {
  type PropertyTone,
  propertyToneClassName,
  propertyToneColor,
} from '@tc96/core/property-tone'
import type { CollectionTextsOf } from '@tc96/patterns/collection/core'
import type {
  CollectionCell,
  CollectionCellProps,
} from '@tc96/patterns/collection/parts'
import {
  IconFrame,
  type IconFrameSize,
  iconFrameStyle,
} from '@tc96/primitives/icon-frame'
import { Progress } from '@tc96/primitives/progress'
import { cn } from '@tc96/utils'
import {
  DataDate,
  DataOwner,
  DataSelect,
} from '../../shared/properties/data-properties'
import type { documentsDefinition } from './documents-definition'
import { documentsAccesses, documentsTypes } from './documents-options'
import type {
  DocumentsAccess,
  DocumentsPartsOptions,
  DocumentsRecord,
  DocumentsType,
  DocumentsUpload,
} from './types'

type DocumentsCell = CollectionCell<
  typeof documentsDefinition,
  DocumentsPartsOptions
>

export type DocumentsTexts = CollectionTextsOf<typeof documentsDefinition>

export type DocumentsLabels = CollectionCellProps<
  typeof documentsDefinition
>['labels']

const typeIcons: Record<DocumentsType, Icon> = {
  audio: WaveformIcon,
  document: FileTextIcon,
  image: ImageSquareIcon,
  link: BrowserIcon,
  note: NotepadIcon,
  video: FilmSlateIcon,
}

const typeTones: Record<DocumentsType, PropertyTone> = {
  audio: 'success',
  document: 'info',
  image: 'purple',
  link: 'teal',
  note: 'warning',
  video: 'danger',
}

const accessIcons: Record<DocumentsAccess, Icon> = {
  private: LockSimpleIcon,
  public: GlobeIcon,
  shared: UsersIcon,
}

export const documentsUploadOf = (
  record: DocumentsRecord,
): DocumentsUpload | null =>
  record.kind === 'file' ? (record.upload ?? null) : null

export const documentsSizeOf = (record: DocumentsRecord) =>
  record.kind === 'file' ? record.size : null

/** Renders the type icon of a `Documents1` record: a 16px glyph without `size`, a framed icon with it. */
export function DocumentsTypeIcon({
  size,
  type,
}: Readonly<{
  /** Size of the frame; without it the icon renders as a 16px glyph with no frame, as on a row. */
  size?: IconFrameSize
  /** The type whose icon and tone render. */
  type: DocumentsType
}>) {
  const TypeIcon = typeIcons[type]
  const color = propertyToneColor[typeTones[type]]
  if (!size)
    return (
      <TypeIcon
        aria-hidden="true"
        className="size-4 shrink-0"
        data-type={type}
        style={iconFrameStyle(color, 'plain')}
      />
    )
  return (
    <IconFrame color={color} data-type={type} shape="rounded" size={size}>
      <TypeIcon aria-hidden="true" />
    </IconFrame>
  )
}

/** Renders the shared mark of a `Documents1` record, only while it is shared. */
export function DocumentsSharedMark({
  record,
  texts,
}: Readonly<{
  /** The record whose `access` decides whether the mark renders. */
  record: DocumentsRecord
  /** The definition texts; `access.shared` names the mark. */
  texts: Pick<DocumentsTexts, 'access'>
}>) {
  if (record.access !== 'shared') return null
  const SharedIcon = accessIcons.shared
  return (
    <span
      aria-label={texts.access.shared}
      className="inline-flex shrink-0 text-muted-foreground"
      data-slot="documents-shared-mark"
      role="img"
    >
      <SharedIcon aria-hidden="true" className="size-3.5" />
    </span>
  )
}

/** Renders the upload progress or failure of a `Documents1` file, nothing once it settled. */
export function DocumentsUploadState({
  record,
  texts,
}: Readonly<{
  /** The record whose `upload` renders; a settled record renders nothing. */
  record: DocumentsRecord
  /** The definition texts of the progress bar and the failure. */
  texts: Pick<DocumentsTexts, 'uploadFailed' | 'uploading' | 'uploadProgress'>
}>) {
  const upload = documentsUploadOf(record)
  if (!upload) return null
  if (upload.status === 'failed')
    return (
      <span
        className="flex min-w-0 items-center gap-1.5 text-destructive-foreground"
        data-slot="documents-upload"
        data-status="failed"
      >
        <span
          aria-label={texts.uploadFailed}
          className="inline-flex shrink-0"
          role="img"
        >
          <WarningCircleIcon aria-hidden="true" className="size-3.5" />
        </span>
        <span className="min-w-0 truncate">{upload.error}</span>
      </span>
    )
  const progress = Math.min(100, Math.max(0, Math.round(upload.progress)))
  return (
    <span
      className="flex min-w-0 items-center gap-2 text-muted-foreground tabular-nums"
      data-slot="documents-upload"
      data-status="uploading"
    >
      <Progress
        aria-label={texts.uploadProgress.replace('{label}', record.name)}
        className="w-32 shrink-0"
        value={progress}
      />
      <span className="whitespace-nowrap">
        {texts.uploading.replace('{progress}', String(progress))}
      </span>
    </span>
  )
}

/** Renders the framed type icon and the name of a `Documents1` record with its pinned mark and upload state; assistive technology also reads the type. */
export const DocumentsNameCell: DocumentsCell = ({ labels, record, texts }) => (
  <span className="flex min-w-56 max-w-96 items-center gap-3">
    <DocumentsTypeIcon size="xs" type={record.type} />
    <span className="sr-only">{labels.options.type[record.type]}</span>
    <span className="grid min-w-0 gap-1">
      <span className="flex min-w-0 items-center gap-1.5">
        <span className="min-w-0 truncate font-medium">{record.name}</span>
        {record.pinned ? (
          <span
            aria-label={texts.pinned}
            className="inline-flex shrink-0 text-muted-foreground"
            data-slot="documents-pinned"
            role="img"
          >
            <PushPinIcon aria-hidden="true" className="size-3.5" />
          </span>
        ) : null}
      </span>
      <DocumentsUploadState record={record} texts={texts} />
    </span>
  </span>
)

/** Renders the type of a `Documents1` record, as a badge when `options.typeVariant` is `badge`. */
export const DocumentsTypeCell: DocumentsCell = ({
  labels,
  options,
  record,
}) => {
  const TypeIcon = typeIcons[record.type]
  if (options.typeVariant === 'badge')
    return (
      <DataSelect
        ariaLabel={labels.columns.type}
        options={documentsTypes.map((value) => ({
          icon: typeIcons[value],
          label: labels.options.type[value],
          tone: typeTones[value],
          value,
        }))}
        value={record.type}
        variant="badge"
      />
    )
  return (
    <span className="flex min-w-0 items-center gap-1.5" data-type={record.type}>
      <TypeIcon
        aria-hidden="true"
        className={cn(
          'size-4 shrink-0',
          propertyToneClassName[typeTones[record.type]],
        )}
      />
      <span className="truncate">{labels.options.type[record.type]}</span>
    </span>
  )
}

/** Renders the size of a `Documents1` file, or the empty mark. */
export const DocumentsSizeCell: DocumentsCell = ({ record, texts }) => {
  const size = documentsSizeOf(record)
  return (
    <span
      className={
        size
          ? 'whitespace-nowrap tabular-nums'
          : 'whitespace-nowrap text-muted-foreground'
      }
    >
      {size ?? texts.noSize}
    </span>
  )
}

/** Renders the access of a `Documents1` record with its icon. */
export const DocumentsAccessCell: DocumentsCell = ({
  labels,
  record,
  texts,
}) => (
  <DataSelect
    ariaLabel={labels.columns.access}
    options={documentsAccesses.map((access) => ({
      icon: accessIcons[access],
      label: texts.access[access],
      tone: 'neutral' as const,
      value: access,
    }))}
    value={record.access}
    variant="plain"
  />
)

/** Renders who created a `Documents1` record, from the `people` catalog. */
export const DocumentsCreatedByCell: DocumentsCell = ({
  catalogs,
  labels,
  record,
  texts,
}) => (
  <DataOwner
    ariaLabel={labels.columns.createdBy}
    owners={catalogs.people ?? []}
    placeholder={texts.noCreator}
    value={record.createdById}
    variant="plain"
  />
)

/** Renders when a `Documents1` record was created. */
export const DocumentsCreatedAtCell: DocumentsCell = ({
  labels,
  locale,
  record,
  texts,
  timeZone,
}) => (
  <DataDate
    ariaLabel={labels.columns.createdAt}
    fallback={texts.noDate}
    locale={locale}
    timeZone={timeZone}
    value={record.createdAt}
    variant="plain"
  />
)
