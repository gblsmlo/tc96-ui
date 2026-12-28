'use client'

import { InfoIcon, PlusIcon } from '@phosphor-icons/react'
import { Alert, AlertDescription } from '@tc96/primitives/alert'
import { Button } from '@tc96/primitives/button'
import { createAmountFormatter } from '@tc96/core/helpers/format'
import { statusAppearance } from '@tc96/primitives/lib/vocabulary'
import type {
  CollectionCellProps,
  CollectionKanbanGroupProps,
  CollectionRecordProps,
  CollectionSlotProps,
} from '@tc96/patterns/collection/parts'
import { DateProperty } from '@tc96/patterns/properties/display/date/date-property'
import { TextProperty } from '@tc96/patterns/properties/display/text/text-property'
import { DataCollectionListRow } from '../../shared/collection/data-collection-record-parts'
import { DataOwner, DataSelect } from '../../shared/properties/data-properties'
import { CrmKanbanCard, useOnCrmCard } from './crm-2-card'
import type { crm2Definition } from './crm-2-definition'
import {
  activeCrmLeadsStageOf,
  canEditCrmLead,
  crmLeadsOrigins,
} from './crm-2-options'
import type { CrmLeadsOrigin, CrmLeadsPartsOptions } from './types'

type CrmLeadsCellProps = CollectionCellProps<
  typeof crm2Definition,
  CrmLeadsPartsOptions
>

const fill = (template: string, name: string, value: string) =>
  template.replace(`{${name}}`, value)

const moneyOf = (cents: number, currency: string, locale: string) =>
  createAmountFormatter({ currency, locale }).format(cents / 100)

/** Renders the title of a lead. */
export function CrmLeadsTitleCell({ record }: CrmLeadsCellProps) {
  return <span className="block truncate font-medium">{record.title}</span>
}

/** Renders the company of a lead, or `texts.noCompany`. */
export function CrmLeadsCompanyCell({
  labels,
  record,
  texts,
}: CrmLeadsCellProps) {
  return (
    <TextProperty
      ariaLabel={labels.columns.company}
      labels={{ fallback: texts.noCompany }}
      value={record.company}
      variant="plain"
    />
  )
}

/** Renders the main contact of a lead, or `texts.noContact`. */
export function CrmLeadsContactCell({
  labels,
  record,
  texts,
}: CrmLeadsCellProps) {
  return (
    <TextProperty
      ariaLabel={labels.columns.contact}
      labels={{ fallback: texts.noContact }}
      value={record.contact}
      variant="plain"
    />
  )
}

/** Renders the stage of a lead; a lead that may move offers the active stages and reports an `edit` of `stageId`. */
export function CrmLeadsStageCell({
  labels,
  options,
  record,
  report,
}: CrmLeadsCellProps) {
  const stages = record.movable
    ? options.stages.filter(
        (stage) => !stage.inactive || stage.id === record.stageId,
      )
    : options.stages
  return (
    <DataSelect<string>
      ariaLabel={labels.columns.stage}
      onChange={
        record.movable
          ? (stageId) => {
              if (stageId !== record.stageId)
                report({
                  field: 'stageId',
                  id: record.id,
                  type: 'edit',
                  value: stageId,
                })
            }
          : undefined
      }
      options={stages.map((stage) => ({
        ...statusAppearance[stage.category ?? 'todo'],
        label: stage.label,
        value: stage.id,
      }))}
      value={record.stageId}
    />
  )
}

/** Renders the origin of a lead; an editable lead reports an `edit` of `origin`. */
export function CrmLeadsOriginCell({
  labels,
  record,
  report,
}: CrmLeadsCellProps) {
  return (
    <DataSelect<CrmLeadsOrigin>
      ariaLabel={labels.columns.origin}
      onChange={
        canEditCrmLead(record)
          ? (origin) => {
              if (origin !== record.origin)
                report({
                  field: 'origin',
                  id: record.id,
                  type: 'edit',
                  value: origin,
                })
            }
          : undefined
      }
      options={crmLeadsOrigins.map((origin) => ({
        label: labels.options.origin[origin],
        value: origin,
      }))}
      value={record.origin}
    />
  )
}

/** Renders the owner of a lead; an editable lead reports an `edit` of `ownerId`. */
export function CrmLeadsOwnerCell({
  catalogs,
  labels,
  record,
  report,
  texts,
}: CrmLeadsCellProps) {
  return (
    <DataOwner
      ariaLabel={labels.columns.owner}
      onChange={
        canEditCrmLead(record)
          ? (ownerId) => {
              if (ownerId !== record.ownerId)
                report({
                  field: 'ownerId',
                  id: record.id,
                  type: 'edit',
                  value: ownerId,
                })
            }
          : undefined
      }
      owners={catalogs.owners ?? []}
      placeholder={texts.unassigned}
      value={record.ownerId}
    />
  )
}

/** Renders the value of a lead in the parts' currency, or `texts.noValue`. */
export function CrmLeadsValueCell({
  locale,
  options,
  record,
  texts,
}: CrmLeadsCellProps) {
  if (record.valueCents === null)
    return (
      <span className="text-muted-foreground text-sm">{texts.noValue}</span>
    )
  return (
    <span className="text-sm tabular-nums" data-slot="crm-leads-value">
      {moneyOf(record.valueCents, options.currency, locale)}
    </span>
  )
}

/** Renders the next action of a lead, or `texts.noNextAction`. */
export function CrmLeadsNextActionCell({
  labels,
  record,
  texts,
}: CrmLeadsCellProps) {
  return (
    <TextProperty
      ariaLabel={labels.columns.nextAction}
      labels={{ fallback: texts.noNextAction }}
      value={record.nextAction}
      variant="plain"
    />
  )
}

function LeadDate({
  ariaLabel,
  fallback,
  overdue = false,
  value,
  ...format
}: Readonly<{
  ariaLabel: string
  fallback: string
  locale: string
  overdue?: boolean
  timeZone?: string
  value: string | null
}>) {
  const onCard = useOnCrmCard()
  return (
    <DateProperty
      {...format}
      ariaLabel={ariaLabel}
      className={onCard ? '[&_[data-slot=property-icon]]:hidden' : undefined}
      isOverdue={value !== null && overdue}
      labels={{ fallback }}
      value={value}
      variant="plain"
    />
  )
}

/** Renders the date of the next action, marked when overdue. */
export function CrmLeadsDeadlineCell({
  labels,
  locale,
  record,
  texts,
  timeZone,
}: CrmLeadsCellProps) {
  return (
    <LeadDate
      ariaLabel={labels.columns.nextActionAt}
      fallback={texts.noDeadline}
      locale={locale}
      overdue={record.nextActionOverdue}
      timeZone={timeZone}
      value={record.nextActionAt}
    />
  )
}

/** Renders the day the lead is expected to close, marked when it is late. */
export function CrmLeadsCloseDateCell({
  labels,
  locale,
  record,
  texts,
  timeZone,
}: CrmLeadsCellProps) {
  return (
    <LeadDate
      ariaLabel={labels.columns.closeDate}
      fallback={texts.noCloseDate}
      locale={locale}
      overdue={record.closeDateOverdue}
      timeZone={timeZone}
      value={record.closeDate}
    />
  )
}

type CrmLeadsRecordProps = CollectionRecordProps<
  typeof crm2Definition,
  CrmLeadsPartsOptions
>

/** Renders a lead as a list row: the select box, the title that opens it and, on the right, the `fields` the collection draws from `layouts.list`. */
export function CrmLeadsListRow({
  fields,
  onSelectedChange,
  record,
  report,
  selected,
  texts,
}: CrmLeadsRecordProps) {
  return (
    <DataCollectionListRow
      fields={fields}
      onOpen={() => report({ id: record.id, type: 'open' })}
      openLabel={fill(texts.openRecord, 'label', record.title)}
      selection={
        onSelectedChange && {
          checked: selected,
          label: fill(texts.selectRecord, 'label', record.title),
          onCheckedChange: onSelectedChange,
        }
      }
      title={record.title}
    />
  )
}

/** Renders a lead as the kanban card; a lead that may not be edited keeps its owner. */
export function CrmLeadsKanbanCard({
  fields,
  labels,
  options,
  record,
  report,
  rowMenu,
  texts,
}: CrmLeadsRecordProps) {
  const { id } = record
  return (
    <CrmKanbanCard
      fields={fields}
      onCreateRelated={(kind) =>
        report({ event: 'createRelated', payload: { id, kind }, type: 'event' })
      }
      onOpen={() => report({ id, type: 'open' })}
      onOwnerChange={
        canEditCrmLead(record)
          ? (value) => report({ field: 'ownerId', id, type: 'edit', value })
          : undefined
      }
      onViewRelated={(kind) =>
        report({ event: 'viewRelated', payload: { id, kind }, type: 'event' })
      }
      ownerId={record.ownerId}
      owners={options.owners}
      relatedCounts={record.relatedCounts}
      rowMenu={rowMenu}
      summary={record.summary}
      texts={{
        ...texts,
        noOwner: texts.unassigned,
        owner: labels.columns.owner,
      }}
      title={record.title}
    />
  )
}

/** The header of a board column: the total value of the column (`stageValues` when grouped by stage, else the sum of its leads) and, by stage, the New lead em button that reports the `createInStage` event. */
export function CrmLeadsColumnHeader({
  group,
  locale,
  options,
  report,
  texts,
}: CollectionKanbanGroupProps<typeof crm2Definition, CrmLeadsPartsOptions>) {
  const byStage = group.groupBy === 'stage'
  const stage = byStage
    ? activeCrmLeadsStageOf(options.stages, group.value)
    : undefined
  const value =
    byStage && options.stageValues && group.value !== null
      ? (options.stageValues[group.value] ?? 0)
      : group.records.reduce((sum, lead) => sum + (lead.valueCents ?? 0), 0)
  return (
    <>
      {value > 0 ? (
        <span
          className="me-1 text-muted-foreground text-xs tabular-nums"
          data-slot="crm-leads-column-value"
        >
          {moneyOf(value, options.currency, locale)}
        </span>
      ) : null}
      {stage ? (
        <Button
          aria-label={fill(texts.createInStage, 'stage', stage.label)}
          onClick={() =>
            report({ event: 'createInStage', payload: stage.id, type: 'event' })
          }
          size="icon-sm"
          variant="ghost"
        >
          <PlusIcon aria-hidden="true" />
        </Button>
      ) : null}
    </>
  )
}

/** The notice above the board that some stages show only their first leads; only in the kanban and only while `boardHasMore`. */
export function CrmLeadsBoardNotice({
  options,
  state,
  texts,
}: CollectionSlotProps<typeof crm2Definition, CrmLeadsPartsOptions>) {
  if (state.layout !== 'kanban' || !options.boardHasMore) return null
  return (
    <Alert role="status" variant="info">
      <InfoIcon aria-hidden="true" />
      <AlertDescription>{texts.boardHasMore}</AlertDescription>
    </Alert>
  )
}
