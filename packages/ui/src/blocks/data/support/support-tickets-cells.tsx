import {
  CreditCardIcon,
  DatabaseIcon,
  DownloadSimpleIcon,
  PuzzlePieceIcon,
  ShieldCheckIcon,
} from '@phosphor-icons/react'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/ui/avatar'
import { Button } from '@tc96/ui/button'
import { getInitials } from '@tc96/ui/helpers/initials'
import { Input } from '@tc96/ui/input'
import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
import { CollectionPagination } from '@tc96/ui/patterns/collection-pagination/components/collection-pagination'
import type {
  CollectionViewCellProps,
  CollectionViewSlotProps,
} from '@tc96/ui/patterns/collection-view/parts'
import { ToolbarButton } from '@tc96/ui/toolbar'
import { cn } from '@tc96/utils'
import {
  dataPriorities,
  dataPriorityAppearance,
  defaultDataPriorityLabels,
} from '../shared/properties/data-priority'
import {
  DataSelect,
  dataSelectOptions,
} from '../shared/properties/data-properties'
import type { DataOptionAppearance } from '../shared/properties/types'
import { supportTicketsQueues, supportTicketsStatuses } from './options'
import type { supportTicketsView } from './support-tickets-view'
import type {
  SupportQueue,
  SupportSlaTone,
  SupportStatus,
  SupportTicketsPartsOptions,
} from './types'

/** The props every cell of `supportTicketsParts` receives. */
export type SupportTicketCellProps = CollectionViewCellProps<
  typeof supportTicketsView,
  SupportTicketsPartsOptions
>

type SupportTicketsSlotProps = CollectionViewSlotProps<
  typeof supportTicketsView,
  SupportTicketsPartsOptions
>

export const supportTicketsQueueAppearance = {
  authentication: { icon: ShieldCheckIcon, tone: 'info' },
  billing: { icon: CreditCardIcon, tone: 'warning' },
  integrations: { icon: PuzzlePieceIcon, tone: 'success' },
  platform: { icon: DatabaseIcon, tone: 'neutral' },
} as const satisfies Record<SupportQueue, DataOptionAppearance>

export const supportTicketsStatusAppearance =
  defineStatusAppearance<SupportStatus>({
    open: 'todo',
    pending: 'in-review',
    resolved: 'done',
  })

const slaTones = {
  breached:
    'text-destructive-foreground in-data-[state=selected]:text-foreground',
  closed: 'text-muted-foreground in-data-[state=selected]:text-foreground',
  healthy: 'text-success-foreground in-data-[state=selected]:text-foreground',
  warning: 'text-warning-foreground in-data-[state=selected]:text-foreground',
} as const satisfies Record<SupportSlaTone, string>

const priorityOptions = dataSelectOptions(
  dataPriorities,
  defaultDataPriorityLabels,
  dataPriorityAppearance,
)

/** The title, the code and the opening time of the ticket. */
export function SupportTicketCell({ record }: SupportTicketCellProps) {
  return (
    <span className="grid min-w-0 gap-0.5">
      <span className="truncate font-medium">{record.title}</span>
      <span className="flex items-center gap-1.5 text-muted-foreground">
        <span className="tabular-nums">{record.code}</span>
        <span aria-hidden="true">·</span>
        <span className="truncate">{record.opened}</span>
      </span>
    </span>
  )
}

/** The avatar, the name and the company of the person who opened the ticket. */
export function SupportRequesterCell({ record }: SupportTicketCellProps) {
  const { requester } = record

  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <Avatar className="size-7">
        {requester.imageUrl ? (
          <AvatarImage alt="" src={requester.imageUrl} />
        ) : null}
        <AvatarFallback className="text-xs">
          {getInitials(requester.name)}
        </AvatarFallback>
      </Avatar>
      <span className="grid min-w-0 gap-0.5">
        <span className="truncate font-medium">{requester.name}</span>
        <span className="truncate text-muted-foreground">
          {requester.company}
        </span>
      </span>
    </div>
  )
}

/** The queue of the ticket, read-only. */
export function SupportQueueCell({ labels, record }: SupportTicketCellProps) {
  return (
    <DataSelect
      ariaLabel={labels.columns.queue}
      options={dataSelectOptions(
        supportTicketsQueues,
        labels.options.queue,
        supportTicketsQueueAppearance,
      )}
      value={record.queue}
    />
  )
}

/** The priority of the ticket, read-only. */
export function SupportPriorityCell({
  labels,
  record,
}: SupportTicketCellProps) {
  return (
    <DataSelect
      ariaLabel={labels.columns.priority}
      options={priorityOptions}
      value={record.priority}
    />
  )
}

/** The time left to the deadline, tinted by its tone, with its caption. */
export function SupportSlaCell({ record: { sla } }: SupportTicketCellProps) {
  return (
    <span className="grid min-w-0 gap-0.5">
      <span
        className={cn('truncate font-medium', slaTones[sla.tone])}
        data-sla={sla.tone}
      >
        {sla.label}
      </span>
      <span className="truncate text-muted-foreground">{sla.caption}</span>
    </span>
  )
}

/** The status of the ticket, read-only. */
export function SupportStatusCell({ labels, record }: SupportTicketCellProps) {
  return (
    <DataSelect
      ariaLabel={labels.columns.status}
      options={dataSelectOptions(
        supportTicketsStatuses,
        labels.options.status,
        supportTicketsStatusAppearance,
      )}
      value={record.status}
    />
  )
}

/** The search field of the toolbar, drawn only when `options.search` is set: it shows that text and reports the `search` event on every keystroke. */
export function SupportTicketsSearch({
  options,
  report,
  texts,
}: SupportTicketsSlotProps) {
  if (options.search === undefined) return null
  return (
    <Input
      aria-label={texts.search}
      className="w-40 max-w-64 sm:w-64"
      data-slot="support-search"
      onChange={(event) =>
        report({ event: 'search', payload: event.target.value, type: 'event' })
      }
      placeholder={texts.search}
      type="search"
      value={options.search}
    />
  )
}

/** Exportar CSV at the end of the toolbar: reports the `export` event. */
export function SupportTicketsExport({
  report,
  texts,
}: SupportTicketsSlotProps) {
  return (
    <ToolbarButton
      onClick={() => report({ event: 'export', payload: null, type: 'event' })}
      render={<Button type="button" variant="outline" />}
    >
      <DownloadSimpleIcon aria-hidden="true" />
      {texts.export}
    </ToolbarButton>
  )
}

/** The pagination row below the table, drawn only when `options.pagination` is set: Linhas por página reports the `pageSize` event, after a `page` change back to the first page when another page is on screen; a page button reports a `page` change. */
export function SupportTicketsPagination({
  options: { pagination },
  report,
  state,
  texts,
}: SupportTicketsSlotProps) {
  if (pagination === undefined) return null
  const { onPageChange } = pagination
  return (
    <CollectionPagination
      data-slot="support-pagination"
      label={texts.pagination}
      onPageChange={onPageChange}
      onPageSizeChange={(size) => {
        if (state.page !== 1) onPageChange(1)
        report({ event: 'pageSize', payload: size, type: 'event' })
      }}
      page={state.page}
      pageCount={pagination.pageCount}
      pageSize={pagination.pageSize}
      pageSizeLabel={texts.rowsPerPage}
      pageSizeOptions={pagination.pageSizeOptions}
      total={pagination.total}
    />
  )
}
