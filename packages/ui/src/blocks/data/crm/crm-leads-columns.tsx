import type { DataTableColumnDef } from '@tc96/ui/patterns/data-table/data-table-features'
import { createDataTableSelectColumn } from '@tc96/ui/patterns/data-table/data-table-select-column'
import type { DataCollectionSkeletonCell } from '../shared/collection/data-collection-loading'
import {
  CrmLeadsContactField,
  CrmLeadsDeadlineField,
  type CrmLeadsFieldContext,
  CrmLeadsNextActionField,
  CrmLeadsOriginField,
  CrmLeadsOwnerField,
  CrmLeadsStageField,
  CrmLeadsTagsField,
  CrmLeadsValueField,
} from './crm-leads-fields'
import type { CrmLead, CrmLeadsColumnId } from './types'

export function createCrmLeadsColumns(
  context: CrmLeadsFieldContext,
  selectable: boolean,
): DataTableColumnDef<CrmLead>[] {
  const { labels } = context
  const column = (id: CrmLeadsColumnId) => ({
    header: labels.columns[id],
    id,
    meta: { label: labels.columns[id] },
  })

  return [
    ...(selectable
      ? [
          createDataTableSelectColumn<CrmLead>({
            getRowLabel: (item) => labels.selectRecord(item.title),
            selectAllLabel: labels.selectAll,
          }),
        ]
      : []),
    {
      ...column('title'),
      accessorFn: (item) => item.title,
      cell: ({ row }) => (
        <span className="block min-w-40 max-w-72 truncate font-medium">
          {row.original.title}
        </span>
      ),
      size: 280,
    },
    {
      ...column('contact'),
      accessorFn: (item) => item.contact,
      cell: ({ row }) => (
        <CrmLeadsContactField context={context} item={row.original} />
      ),
      size: 220,
    },
    {
      ...column('stage'),
      accessorFn: (item) => item.stageId,
      cell: ({ row }) => (
        <CrmLeadsStageField context={context} item={row.original} />
      ),
      size: 170,
    },
    {
      ...column('origin'),
      accessorFn: (item) => item.origin,
      cell: ({ row }) => (
        <CrmLeadsOriginField context={context} item={row.original} />
      ),
      size: 160,
    },
    {
      ...column('owner'),
      accessorFn: (item) => item.ownerId,
      cell: ({ row }) => (
        <CrmLeadsOwnerField context={context} item={row.original} />
      ),
      size: 170,
    },
    {
      ...column('value'),
      accessorFn: (item) => item.valueCents,
      cell: ({ row }) => (
        <CrmLeadsValueField context={context} item={row.original} />
      ),
      meta: { align: 'end', label: labels.columns.value },
      size: 140,
    },
    {
      ...column('nextAction'),
      accessorFn: (item) => item.nextAction,
      cell: ({ row }) => (
        <CrmLeadsNextActionField context={context} item={row.original} />
      ),
      size: 220,
    },
    {
      ...column('nextActionAt'),
      accessorFn: (item) => item.nextActionAt,
      cell: ({ row }) => (
        <CrmLeadsDeadlineField context={context} item={row.original} />
      ),
      size: 140,
    },
    {
      ...column('tags'),
      accessorFn: (item) => item.tagIds,
      cell: ({ row }) => (
        <CrmLeadsTagsField context={context} item={row.original} />
      ),
      size: 200,
    },
  ]
}

export const crmLeadsColumnSkeletons: Readonly<
  Record<string, DataCollectionSkeletonCell>
> = {
  title: 'text',
  contact: 'text',
  stage: 'badge',
  origin: 'text',
  owner: 'avatar',
  value: 'text',
  nextAction: 'text',
  nextActionAt: 'text',
  tags: 'badge',
}
