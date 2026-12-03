import {
  DataCollectionKanbanCard,
  type DataCollectionKanbanField,
} from '../shared/collection/data-collection-record-parts'
import {
  CrmLeadsDeadlineField,
  type CrmLeadsFieldContext,
  CrmLeadsNextActionField,
  CrmLeadsOwnerField,
  CrmLeadsTagsField,
  CrmLeadsValueField,
} from './crm-leads-fields'
import type { CrmLead } from './types'

export const renderCrmLeadsKanbanCard =
  (context: CrmLeadsFieldContext) => (item: CrmLead) => {
    const { labels, onOpen } = context
    const fields: DataCollectionKanbanField[] = [
      {
        id: 'next-action',
        label: labels.columns.nextAction,
        value: <CrmLeadsNextActionField context={context} item={item} />,
      },
    ]
    if (item.nextActionAt)
      fields.push({
        id: 'next-action-at',
        label: labels.columns.nextActionAt,
        value: <CrmLeadsDeadlineField context={context} item={item} />,
      })
    if (item.valueCents !== null)
      fields.push({
        id: 'value',
        label: labels.columns.value,
        value: <CrmLeadsValueField context={context} item={item} />,
      })
    if (item.tagIds.length > 0)
      fields.push({
        id: 'tags',
        label: labels.columns.tags,
        value: <CrmLeadsTagsField context={context} item={item} />,
      })

    return (
      <DataCollectionKanbanCard
        caption={item.contact ? [item.contact] : []}
        fields={fields}
        footer={
          item.ownerId ? (
            <CrmLeadsOwnerField
              avatarOnly
              context={{ ...context, onOwnerChange: undefined }}
              item={item}
              variant="plain"
            />
          ) : undefined
        }
        onOpen={onOpen ? () => onOpen(item.id) : undefined}
        openLabel={labels.openRecord(item.title)}
        title={item.title}
      />
    )
  }
