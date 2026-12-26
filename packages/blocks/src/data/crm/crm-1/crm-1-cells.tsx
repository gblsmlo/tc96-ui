'use client'

import type {
  CollectionCellProps,
  CollectionRecordProps,
} from '@tc96/patterns/collection/parts'
import { SelectProperty } from '@tc96/patterns/properties/display/select/select-property'
import { TextProperty } from '@tc96/patterns/properties/display/text/text-property'
import { statusAppearance } from '@tc96/primitives/lib/vocabulary'
import { CrmKanbanCard, CrmPartyKindProperty } from '../shared/crm-kanban-card'
import type { crm1Definition } from './crm-1-definition'
import type { Crm1PartsOptions } from './types'

type Crm1CellProps = CollectionCellProps<
  typeof crm1Definition,
  Crm1PartsOptions
>

/** Renders the name of a contact, with the archived mark when archived. */
export function Crm1NameCell({ record, texts }: Crm1CellProps) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <span className="min-w-0 truncate font-medium">{record.name}</span>
      {record.archived ? (
        <span className="shrink-0 text-muted-foreground">{texts.archived}</span>
      ) : null}
    </span>
  )
}

/** Renders whether a contact is a person or a company. */
export function Crm1KindCell({ labels, record, texts }: Crm1CellProps) {
  return (
    <CrmPartyKindProperty
      ariaLabel={labels.columns.kind}
      texts={texts}
      value={record.kind}
    />
  )
}

/** Renders the stage of a contact, or `texts.noStage`; an unarchived contact offers the stages and reports an `edit` of `stageId`. */
export function Crm1StageCell({
  labels,
  options,
  record,
  report,
  texts,
}: Crm1CellProps) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.stage}
      onValueChange={
        record.archived
          ? undefined
          : (stageId) =>
              report({
                field: 'stageId',
                id: record.id,
                type: 'edit',
                value: stageId,
              })
      }
      options={options.stages.map((stage) => ({
        ...statusAppearance[stage.category ?? 'todo'],
        label: stage.label,
        value: stage.id,
      }))}
      placeholder={texts.noStage}
      value={record.stageId}
    />
  )
}

/** Renders the e-mail of a contact, copyable, or `texts.noEmail`. */
export function Crm1EmailCell({ labels, record, texts }: Crm1CellProps) {
  return (
    <TextProperty
      ariaLabel={labels.columns.email}
      copyable
      labels={{ copy: texts.copyEmail, fallback: texts.noEmail }}
      value={record.email}
      variant="plain"
    />
  )
}

/** Renders the phone of a contact, copyable, or `texts.noPhone`. */
export function Crm1PhoneCell({ labels, record, texts }: Crm1CellProps) {
  return (
    <TextProperty
      ariaLabel={labels.columns.phone}
      copyable
      labels={{ copy: texts.copyPhone, fallback: texts.noPhone }}
      value={record.phone}
      variant="plain"
    />
  )
}

/** Renders the CPF or CNPJ of a contact, copyable, or `texts.noDocument`. */
export function Crm1DocumentCell({ labels, record, texts }: Crm1CellProps) {
  return (
    <TextProperty
      ariaLabel={labels.columns.document}
      copyable
      labels={{ copy: texts.copyDocument, fallback: texts.noDocument }}
      value={record.document}
      variant="plain"
    />
  )
}

type Crm1RecordProps = CollectionRecordProps<
  typeof crm1Definition,
  Crm1PartsOptions
>

/** Renders a contact as the kanban card of the CRM blocks; an archived one keeps its owner. */
export function Crm1KanbanCard({
  fields,
  options,
  record,
  report,
  rowMenu,
  texts,
}: Crm1RecordProps) {
  const { id } = record
  return (
    <CrmKanbanCard
      fields={fields}
      onCreateRelated={(kind) =>
        report({ event: 'createRelated', payload: { id, kind }, type: 'event' })
      }
      onOpen={() => report({ id, type: 'open' })}
      onOwnerChange={
        record.archived
          ? undefined
          : (value) => report({ field: 'ownerId', id, type: 'edit', value })
      }
      onViewRelated={(kind) =>
        report({ event: 'viewRelated', payload: { id, kind }, type: 'event' })
      }
      ownerId={record.ownerId}
      owners={options.owners}
      relatedCounts={record.relatedCounts}
      rowMenu={rowMenu}
      summary={record.summary}
      texts={texts}
      title={record.name}
    />
  )
}
