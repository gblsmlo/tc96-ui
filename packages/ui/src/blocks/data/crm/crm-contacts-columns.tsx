import type { DataTableColumnDef } from '@tc96/ui/patterns/data-table/data-table-features'
import { createDataTableSelectColumn } from '@tc96/ui/patterns/data-table/data-table-select-column'
import type { DataCollectionSkeletonCell } from '../shared/collection/data-collection-loading'
import {
  CrmContactsDocumentField,
  CrmContactsEmailField,
  type CrmContactsFieldContext,
  CrmContactsNameCell,
  CrmContactsPhoneField,
  type CrmContactsRow,
  CrmContactsSectorField,
  CrmContactsTagsField,
} from './crm-contacts-fields'

type Column = DataTableColumnDef<CrmContactsRow>

export function createCrmContactsColumns(
  context: CrmContactsFieldContext,
  selectable: boolean,
): Column[] {
  const { labels, variant } = context
  const variantLabels = labels[variant]
  const header = (label: string, id: string) => ({
    header: label,
    id,
    meta: { label },
  })

  const name: Column = {
    ...header(variantLabels.columns.name, 'name'),
    accessorFn: (item) => item.name,
    cell: ({ row }) => (
      <CrmContactsNameCell context={context} item={row.original} />
    ),
    size: 280,
  }
  const phone: Column = {
    ...header(variantLabels.columns.phone, 'phone'),
    accessorFn: (item) => item.phone,
    cell: ({ row }) => (
      <CrmContactsPhoneField context={context} item={row.original} />
    ),
    size: 200,
  }
  const document: Column = {
    ...header(variantLabels.columns.document, 'document'),
    accessorFn: (item) => item.document,
    cell: ({ row }) => (
      <CrmContactsDocumentField context={context} item={row.original} />
    ),
    size: 220,
  }
  const tags: Column = {
    ...header(variantLabels.columns.tags, 'tags'),
    accessorFn: (item) => item.tagIds,
    cell: ({ row }) => (
      <CrmContactsTagsField context={context} item={row.original} />
    ),
    size: 220,
  }
  const select = selectable
    ? [
        createDataTableSelectColumn<CrmContactsRow>({
          getRowLabel: (item) => labels.selectRecord(item.name),
          selectAllLabel: variantLabels.selectAll,
        }),
      ]
    : []

  if (variant === 'people')
    return [
      ...select,
      name,
      {
        ...header(labels.people.columns.email, 'email'),
        accessorFn: (item) => item.email ?? null,
        cell: ({ row }) => (
          <CrmContactsEmailField context={context} item={row.original} />
        ),
        size: 260,
      },
      phone,
      document,
      tags,
    ]

  return [
    ...select,
    name,
    phone,
    document,
    {
      ...header(labels.companies.columns.sector, 'sector'),
      accessorFn: (item) => item.sectorId ?? null,
      cell: ({ row }) => (
        <CrmContactsSectorField context={context} item={row.original} />
      ),
      size: 180,
    },
    tags,
  ]
}

export const crmContactsColumnSkeletons: Readonly<
  Record<string, DataCollectionSkeletonCell>
> = {
  name: 'title',
  email: 'text',
  phone: 'text',
  document: 'text',
  sector: 'badge',
  tags: 'badge',
}
