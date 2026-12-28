'use client'

import {
  SealCheckIcon,
  HouseIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
} from '@phosphor-icons/react'
import type {
  CollectionCellProps,
  CollectionKanbanGroupProps,
  CollectionRecordProps,
} from '@tc96/patterns/collection/parts'
import {
  KanbanCard,
  KanbanCardAction,
  KanbanCardBody,
  KanbanCardControl,
  KanbanCardDescription,
  KanbanCardFooter,
  KanbanCardHeader,
  KanbanCardOpenTrigger,
  KanbanCardTitle,
} from '@tc96/patterns/kanban-card/components/kanban-card'
import { IconLabelProperty } from '@tc96/patterns/properties/display/icon-label/icon-label-property'
import { SelectProperty } from '@tc96/patterns/properties/display/select/select-property'
import {
  defineStatusAppearance,
  propertyIcons,
  visibilityIcons,
} from '@tc96/primitives/lib/vocabulary'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import { dataPriorityAppearance } from '../../shared/properties/data-priority'
import {
  DataSelect,
  dataSelectOptions,
} from '../../shared/properties/data-properties'
import { financeStageOptions } from '../shared/finance-appearance'
import { FinanceStageField } from '../shared/finance-fields'
import type { FinancePartsOptions } from '../shared/types'
import {
  type finance13Definition,
  purchaseWishPriorities,
  purchaseWishScopes,
  purchaseWishStages,
} from './finance-13-definition'
import type { PurchaseWishStage, PurchaseWishVote } from './types'

type WishCellProps = CollectionCellProps<
  typeof finance13Definition,
  FinancePartsOptions
>

const stageAppearance = defineStatusAppearance<PurchaseWishStage>({
  bought: 'done',
  considering: 'in-progress',
  decided: 'in-review',
  dropped: 'canceled',
  wanted: 'backlog',
})

const purchaseWishVotes = [
  'for',
  'against',
] as const satisfies readonly PurchaseWishVote[]

const scopeIcons = { home: HouseIcon, private: visibilityIcons.restricted }

/** Renders the stage of the decision; choosing another reports an `edit` of `stage`, offered only with `canDecide`. */
export function PurchaseWishStageCell({
  labels,
  record,
  report,
}: WishCellProps) {
  return (
    <FinanceStageField
      label={labels.columns.stage}
      onChange={
        record.canDecide
          ? (next) => {
              const stage = purchaseWishStages.find((item) => item === next)
              if (stage)
                report({
                  field: 'stage',
                  id: record.id,
                  type: 'edit',
                  value: stage,
                })
            }
          : undefined
      }
      options={financeStageOptions(
        purchaseWishStages,
        labels.options.stage,
        stageAppearance,
      )}
      value={record.stage}
    />
  )
}

/** Renders the priority of a wish; choosing another reports an `edit` of `priority`, `null` for none, offered only with `canEdit`. */
export function PurchaseWishPriorityCell({
  labels,
  record,
  report,
}: WishCellProps) {
  return (
    <SelectProperty
      allowEmpty
      ariaLabel={labels.columns.priority}
      labels={{ emptyOption: labels.options.priority.none }}
      onValueChange={
        record.canEdit
          ? (value) => {
              const priority =
                purchaseWishPriorities.find((item) => item === value) ?? null
              if (priority !== record.priority)
                report({
                  field: 'priority',
                  id: record.id,
                  type: 'edit',
                  value: priority,
                })
            }
          : undefined
      }
      options={dataSelectOptions(
        purchaseWishPriorities,
        labels.options.priority,
        dataPriorityAppearance,
      )}
      placeholder={labels.options.priority.none}
      readOnly={!record.canEdit}
      value={record.priority}
      variant="plain"
    />
  )
}

/** The votes of the house on a wish. With `canVote` each count is a toggle: pressing one reports an `edit` of `myVote`, and pressing the vote already given takes it back with `null`. Without it the counts are text, and nothing when nobody voted. */
function PurchaseWishVotes({
  record,
  report,
  texts,
}: Pick<WishCellProps, 'record' | 'report' | 'texts'>) {
  const { myVote, votesAgainst, votesFor } = record
  const named = (text: string, count: number) =>
    text.replace('{label}', record.title).replace('{count}', String(count))

  if (!record.canVote) {
    if (votesFor + votesAgainst === 0) return null
    return (
      <span className="flex items-center gap-3 text-sm tabular-nums">
        <span className="sr-only">
          {texts.votes
            .replace('{for}', String(votesFor))
            .replace('{against}', String(votesAgainst))}
        </span>
        <span aria-hidden="true" className="flex items-center gap-1">
          <ThumbsUpIcon className="size-4" />
          {votesFor}
        </span>
        <span aria-hidden="true" className="flex items-center gap-1">
          <ThumbsDownIcon className="size-4" />
          {votesAgainst}
        </span>
      </span>
    )
  }

  return (
    <ToggleGroup
      aria-label={texts.votesOf.replace('{label}', record.title)}
      onValueChange={([vote]) =>
        report({
          field: 'myVote',
          id: record.id,
          type: 'edit',
          value: purchaseWishVotes.find((item) => item === vote) ?? null,
        })
      }
      size="sm"
      value={myVote ? [myVote] : []}
    >
      <ToggleGroupItem aria-label={named(texts.voteFor, votesFor)} value="for">
        <ThumbsUpIcon
          aria-hidden="true"
          weight={myVote === 'for' ? 'fill' : 'regular'}
        />
        <span className="tabular-nums">{votesFor}</span>
      </ToggleGroupItem>
      <ToggleGroupItem
        aria-label={named(texts.voteAgainst, votesAgainst)}
        value="against"
      >
        <ThumbsDownIcon
          aria-hidden="true"
          weight={myVote === 'against' ? 'fill' : 'regular'}
        />
        <span className="tabular-nums">{votesAgainst}</span>
      </ToggleGroupItem>
    </ToggleGroup>
  )
}

/** Renders the votes of the house in the table, see `PurchaseWishVotes`. */
export function PurchaseWishVotesCell({
  record,
  report,
  texts,
}: WishCellProps) {
  const voted = record.canVote || record.votesFor + record.votesAgainst > 0
  return voted ? (
    <PurchaseWishVotes record={record} report={report} texts={texts} />
  ) : (
    texts.noValue
  )
}

/** Renders the days a wish has been on the list, and says so when it waited long enough not to be an impulse. */
export function PurchaseWishWaitingCell({
  locale,
  record,
  texts,
}: WishCellProps) {
  const form =
    new Intl.PluralRules(locale).select(record.waitingDays) === 'one'
      ? 'one'
      : 'other'
  const days = texts.waiting[form].replace(
    '{count}',
    String(record.waitingDays),
  )
  return (
    <span className="flex min-w-0 flex-wrap items-center gap-x-1.5 tabular-nums">
      <span>{days}</span>
      {record.waitedEnough ? (
        <span className="flex items-center gap-1 text-muted-foreground">
          <SealCheckIcon aria-hidden="true" className="size-3.5" />
          {texts.waitedEnough}
        </span>
      ) : null}
    </span>
  )
}

/** Renders whether a wish belongs to the home or to one person. */
export function PurchaseWishScopeCell({ labels, record }: WishCellProps) {
  return (
    <DataSelect
      ariaLabel={labels.columns.scope}
      options={purchaseWishScopes.map((value) => ({
        icon: scopeIcons[value],
        label: labels.options.scope[value],
        value,
      }))}
      value={record.scope}
      variant="plain"
    />
  )
}

/** The link to where a wish is sold, which opens in a new tab. */
function PurchaseWishLink({
  record,
  texts,
}: Pick<WishCellProps, 'record' | 'texts'>) {
  if (!record.url) return null
  return (
    <IconLabelProperty
      ariaLabel={record.title}
      icon={propertyIcons.link}
      label={texts.openLink}
      render={<a href={record.url} rel="noreferrer" target="_blank" />}
      variant="plain"
    />
  )
}

/** Renders the link to where a wish is sold in the table. */
export function PurchaseWishLinkCell({ record, texts }: WishCellProps) {
  return record.url ? (
    <PurchaseWishLink record={record} texts={texts} />
  ) : (
    texts.noValue
  )
}

/** Renders a wish as a card of the board: the name that opens it, the price, the row menu, the `fields` the collection draws from `layouts.kanban` and, at the foot, the votes and the link. */
export function PurchaseWishKanbanCard({
  fields,
  options,
  record,
  report,
  rowMenu,
  texts,
}: CollectionRecordProps<typeof finance13Definition, FinancePartsOptions>) {
  const voted = record.canVote || record.votesFor + record.votesAgainst > 0
  return (
    <KanbanCard interactive>
      <KanbanCardOpenTrigger
        aria-label={texts.openRecord.replace('{label}', record.title)}
        onClick={() => report({ id: record.id, type: 'open' })}
      />
      <KanbanCardHeader>
        <KanbanCardTitle className="min-w-0 truncate">
          {record.title}
        </KanbanCardTitle>
        <KanbanCardDescription className="truncate tabular-nums">
          {options.formatAmount(record.priceCents)}
        </KanbanCardDescription>
        {rowMenu ? <KanbanCardAction>{rowMenu}</KanbanCardAction> : null}
      </KanbanCardHeader>
      <KanbanCardBody>{fields}</KanbanCardBody>
      {voted || record.url ? (
        <KanbanCardFooter>
          {voted ? (
            <KanbanCardControl>
              <PurchaseWishVotes
                record={record}
                report={report}
                texts={texts}
              />
            </KanbanCardControl>
          ) : null}
          {record.url ? (
            <KanbanCardControl className="ms-auto">
              <PurchaseWishLink record={record} texts={texts} />
            </KanbanCardControl>
          ) : null}
        </KanbanCardFooter>
      ) : null}
    </KanbanCard>
  )
}

/** The header of a column of the board (`slots.kanbanGroup`): what its wishes cost together. */
export function PurchaseWishColumnTotal({
  group,
  options,
  texts,
}: CollectionKanbanGroupProps<
  typeof finance13Definition,
  FinancePartsOptions
>) {
  const total = group.records.reduce((sum, wish) => sum + wish.priceCents, 0)
  if (total <= 0) return null
  return (
    <span
      className="me-1 text-muted-foreground text-xs tabular-nums"
      data-slot="wish-column-total"
    >
      <span className="sr-only">{texts.columnTotal} </span>
      {options.formatAmount(total)}
    </span>
  )
}
