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
import { TagsProperty } from '@tc96/patterns/properties/display/tags/tags-property'
import { TextProperty } from '@tc96/patterns/properties/display/text/text-property'
import {
  DataCollectionKanbanCard,
  type DataCollectionKanbanField,
} from '../shared/collection/data-collection-record-parts'
import {
  DataDate,
  DataOwner,
  DataSelect,
} from '../shared/properties/data-properties'
import type { crmLeadsDefinition } from './crm-leads-definition'
import {
  activeCrmLeadsStageOf,
  canEditCrmLead,
  crmLeadsOrigins,
} from './options'
import type { CrmLeadsOrigin, CrmLeadsPartsOptions } from './types'

type CrmLeadsCellProps = CollectionCellProps<
  typeof crmLeadsDefinition,
  CrmLeadsPartsOptions
>

const fill = (template: string, name: string, value: string) =>
  template.replace(`{${name}}`, value)

const moneyOf = (cents: number, currency: string, locale: string) =>
  createAmountFormatter({ currency, locale }).format(cents / 100)

/** Renders the title of a lead in the table. */
export function CrmLeadsTitleCell({ record }: CrmLeadsCellProps) {
  return (
    <span className="block min-w-40 max-w-72 truncate font-medium">
      {record.title}
    </span>
  )
}

/** Renders the contact of a lead, or `texts.noContact`. */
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
  avatarOnly = false,
  catalogs,
  labels,
  record,
  report,
  texts,
}: CrmLeadsCellProps & {
  /** Shows only the avatar and edits nothing, as on the kanban card. */
  avatarOnly?: boolean
}) {
  return (
    <DataOwner
      ariaLabel={labels.columns.owner}
      avatarOnly={avatarOnly}
      onChange={
        !avatarOnly && canEditCrmLead(record)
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
      variant={avatarOnly ? 'plain' : undefined}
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
    return <span className="text-muted-foreground">{texts.noValue}</span>
  return (
    <span className="tabular-nums" data-slot="crm-leads-value">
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

/** Renders the date of the next action, marked when overdue. */
export function CrmLeadsDeadlineCell({
  labels,
  locale,
  record,
  texts,
  timeZone,
}: CrmLeadsCellProps) {
  return (
    <DataDate
      ariaLabel={labels.columns.nextActionAt}
      fallback={texts.noDeadline}
      locale={locale}
      overdue={Boolean(record.nextActionAt && record.nextActionOverdue)}
      timeZone={timeZone}
      value={record.nextActionAt}
      variant="plain"
    />
  )
}

/** Renders the tags of a lead as a count badge; nothing without tags. */
export function CrmLeadsTagsCell({
  catalogs,
  labels,
  record,
}: CrmLeadsCellProps) {
  const options = (catalogs.tags ?? [])
    .filter((tag) => record.tagIds.includes(tag.id))
    .map((tag) => ({ label: tag.label, value: tag.id }))
  if (options.length === 0) return null
  return (
    <TagsProperty
      ariaLabel={labels.columns.tags}
      display="count"
      options={options}
      readOnly
      value={options.map((option) => option.value)}
      variant="badge"
    />
  )
}

/** Renders a lead as a kanban card: the contact as caption, the next action, its date, the value and the tags when set, and the owner's avatar. */
export function CrmLeadsKanbanCard(
  props: CollectionRecordProps<typeof crmLeadsDefinition, CrmLeadsPartsOptions>,
) {
  const { labels, record, report, texts } = props
  const fields: DataCollectionKanbanField[] = [
    {
      id: 'next-action',
      label: labels.columns.nextAction,
      value: <CrmLeadsNextActionCell {...props} />,
    },
  ]
  if (record.nextActionAt)
    fields.push({
      id: 'next-action-at',
      label: labels.columns.nextActionAt,
      value: <CrmLeadsDeadlineCell {...props} />,
    })
  if (record.valueCents !== null)
    fields.push({
      id: 'value',
      label: labels.columns.value,
      value: <CrmLeadsValueCell {...props} />,
    })
  if (record.tagIds.length > 0)
    fields.push({
      id: 'tags',
      label: labels.columns.tags,
      value: <CrmLeadsTagsCell {...props} />,
    })
  return (
    <DataCollectionKanbanCard
      caption={record.contact ? [record.contact] : []}
      fields={fields}
      footer={
        record.ownerId ? <CrmLeadsOwnerCell {...props} avatarOnly /> : undefined
      }
      onOpen={() => report({ id: record.id, type: 'open' })}
      openLabel={fill(texts.openRecord, 'label', record.title)}
      title={record.title}
    />
  )
}

/** The header of a board column: the total value of the column (`stageValues` when grouped by stage, else the sum of its leads) and, by stage, the Novo lead em button that reports the `createInStage` event. */
export function CrmLeadsColumnHeader({
  group,
  locale,
  options,
  report,
  texts,
}: CollectionKanbanGroupProps<
  typeof crmLeadsDefinition,
  CrmLeadsPartsOptions
>) {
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
}: CollectionSlotProps<typeof crmLeadsDefinition, CrmLeadsPartsOptions>) {
  if (state.layout !== 'kanban' || !options.boardHasMore) return null
  return (
    <Alert role="status" variant="info">
      <InfoIcon aria-hidden="true" />
      <AlertDescription>{texts.boardHasMore}</AlertDescription>
    </Alert>
  )
}
