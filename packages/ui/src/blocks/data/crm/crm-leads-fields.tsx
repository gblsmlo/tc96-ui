import { statusAppearance } from '@tc96/ui/lib/vocabulary'
import { TagsProperty } from '@tc96/ui/patterns/properties/display/tags/tags-property'
import { TextProperty } from '@tc96/ui/patterns/properties/display/text/text-property'
import {
  DataDate,
  DataOwner,
  DataSelect,
} from '../shared/properties/data-properties'
import type { DataPropertyVariant } from '../shared/properties/types'
import {
  canEditCrmLead,
  canMoveCrmLead,
  crmLeadsOrigins,
} from './crm-leads-options'
import type {
  CrmLead,
  CrmLeadsLabels,
  CrmLeadsOption,
  CrmLeadsOrigin,
  CrmLeadsPerson,
  CrmLeadsStage,
} from './types'

export interface CrmLeadsFieldContext {
  formatMoney: (cents: number) => string
  labels: CrmLeadsLabels
  locale: string
  onOpen?: (leadId: string) => void
  onOriginChange?: (leadId: string, origin: CrmLeadsOrigin) => void
  onOwnerChange?: (leadId: string, ownerId: string) => void
  onStageChange?: (leadId: string, stageId: string) => void
  owners: readonly CrmLeadsPerson[]
  stages: readonly CrmLeadsStage[]
  tags: readonly CrmLeadsOption[]
  timeZone: string
}

interface FieldProps {
  context: CrmLeadsFieldContext
  item: CrmLead
  variant?: DataPropertyVariant
}

const stageOptionsOf = (stages: readonly CrmLeadsStage[]) =>
  stages.map((stage) => ({
    ...statusAppearance[stage.category ?? 'todo'],
    label: stage.label,
    value: stage.id,
  }))

/** Renders the stage value of a `CrmLeads` record as a property display. Takes prepared values; it never fetches or edits them. */
export function CrmLeadsStageField({ context, item, variant }: FieldProps) {
  const { labels, onStageChange, stages } = context
  const editable = Boolean(onStageChange) && canMoveCrmLead(item)
  return (
    <DataSelect<string>
      ariaLabel={labels.columns.stage}
      onChange={
        onStageChange && editable
          ? (stageId) => {
              if (stageId !== item.stageId) onStageChange(item.id, stageId)
            }
          : undefined
      }
      options={stageOptionsOf(
        editable
          ? stages.filter(
              (stage) => !stage.inactive || stage.id === item.stageId,
            )
          : stages,
      )}
      value={item.stageId}
      variant={variant}
    />
  )
}

/** Renders the origin value of a `CrmLeads` record as a property display. Takes prepared values; it never fetches or edits them. */
export function CrmLeadsOriginField({ context, item, variant }: FieldProps) {
  const { labels, onOriginChange } = context
  return (
    <DataSelect<CrmLeadsOrigin>
      ariaLabel={labels.columns.origin}
      onChange={
        onOriginChange && canEditCrmLead(item)
          ? (origin) => {
              if (origin !== item.origin) onOriginChange(item.id, origin)
            }
          : undefined
      }
      options={crmLeadsOrigins.map((origin) => ({
        label: labels.origins[origin],
        value: origin,
      }))}
      value={item.origin}
      variant={variant}
    />
  )
}

/** Renders the owner value of a `CrmLeads` record as a property display. Takes prepared values; it never fetches or edits them. */
export function CrmLeadsOwnerField({
  avatarOnly,
  context,
  item,
  variant,
}: FieldProps & {
  /** Shows only the avatar, without the name. */
  avatarOnly?: boolean
}) {
  const { labels, onOwnerChange, owners } = context
  return (
    <DataOwner
      ariaLabel={labels.columns.owner}
      avatarOnly={avatarOnly}
      onChange={
        onOwnerChange && canEditCrmLead(item)
          ? (ownerId) => {
              if (ownerId !== item.ownerId) onOwnerChange(item.id, ownerId)
            }
          : undefined
      }
      owners={owners}
      placeholder={labels.unassigned}
      value={item.ownerId}
      variant={variant}
    />
  )
}

/** Renders the contact value of a `CrmLeads` record as a property display. Takes prepared values; it never fetches or edits them. */
export function CrmLeadsContactField({ context, item }: FieldProps) {
  const { labels } = context
  return (
    <TextProperty
      ariaLabel={labels.columns.contact}
      value={item.contact}
      variant="plain"
      labels={{ fallback: labels.noContact }}
    />
  )
}

/** Renders the next action value of a `CrmLeads` record as a property display. Takes prepared values; it never fetches or edits them. */
export function CrmLeadsNextActionField({ context, item }: FieldProps) {
  const { labels } = context
  return (
    <TextProperty
      ariaLabel={labels.columns.nextAction}
      value={item.nextAction}
      variant="plain"
      labels={{ fallback: labels.noNextAction }}
    />
  )
}

/** Renders the deadline value of a `CrmLeads` record as a property display. Takes prepared values; it never fetches or edits them. */
export function CrmLeadsDeadlineField({ context, item }: FieldProps) {
  const { labels, locale, timeZone } = context
  return (
    <DataDate
      ariaLabel={labels.columns.nextActionAt}
      fallback={labels.noDeadline}
      locale={locale}
      overdue={Boolean(item.nextActionAt && item.nextActionOverdue)}
      timeZone={timeZone}
      value={item.nextActionAt}
      variant="plain"
    />
  )
}

/** Renders the value value of a `CrmLeads` record as a property display. Takes prepared values; it never fetches or edits them. */
export function CrmLeadsValueField({ context, item }: FieldProps) {
  const { formatMoney, labels } = context
  if (item.valueCents === null)
    return <span className="text-muted-foreground">{labels.noValue}</span>
  return (
    <span className="tabular-nums" data-slot="crm-leads-value">
      {formatMoney(item.valueCents)}
    </span>
  )
}

/** Renders the tags value of a `CrmLeads` record as a property display. Takes prepared values; it never fetches or edits them. */
export function CrmLeadsTagsField({ context, item }: FieldProps) {
  const { labels, tags } = context
  const options = tags
    .filter((tag) => item.tagIds.includes(tag.id))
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
