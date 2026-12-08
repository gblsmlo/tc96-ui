import {
  CalendarDotsIcon,
  CardsIcon,
  GridFourIcon,
  RowsIcon,
  TableIcon,
} from '@phosphor-icons/react'
import { Card, CardDescription, CardHeader, CardTitle } from '@tc96/ui/card'
import { createStatusOptions } from '@tc96/ui/lib/vocabulary'
import {
  CalendarEventChip,
  CalendarEventChipTitle,
  type CollectionCalendarViewProps,
  type CollectionDefinition,
  type CollectionLayout,
  type DataGridColumnDef,
  type DataTableColumnDef,
  KanbanCard,
  KanbanCardDescription,
  KanbanCardHeader,
  KanbanCardTitle,
  ListRow,
  ListRowBody,
  ListRowDescription,
  ListRowTitle,
  type ViewSettingsMode,
} from '@tc96/ui/patterns'

export const itemStatusOptions = createStatusOptions([
  'todo',
  'in-progress',
  'done',
])

export type ItemStatus = (typeof itemStatusOptions)[number]['value']

export interface CollectionItem {
  day: string
  id: string
  owner: string
  status: ItemStatus
  title: string
}

const owners = ['Ana', 'Bruno', 'Carla', 'Diego']

export const collectionItems: CollectionItem[] = Array.from(
  { length: 12 },
  (_, index) => ({
    day: `2026-10-${String(2 + index * 2).padStart(2, '0')}`,
    id: `item-${index + 1}`,
    owner: owners[index % owners.length],
    status: itemStatusOptions[index % itemStatusOptions.length].value,
    title: `Item ${index + 1}`,
  }),
)

export const statusLabelOf = (status: ItemStatus) =>
  itemStatusOptions.find((option) => option.value === status)?.label ?? status

export const createItemCollection = (
  records: CollectionItem[],
): CollectionDefinition<CollectionItem> => ({
  getKey: (item) => item.id,
  getLabel: (item) => item.title,
  groupings: [
    {
      getGroupId: (item) => item.status,
      id: 'status',
      label: 'Status',
      options: itemStatusOptions.map(({ label, value }) => ({
        id: value,
        label,
      })),
      setGroupId: (item, groupId) => {
        const status = itemStatusOptions.find(({ value }) => value === groupId)
        return status ? { ...item, status: status.value } : item
      },
    },
  ],
  records,
})

const columns = [
  { accessorKey: 'title', header: 'Item' },
  {
    accessorFn: (item: CollectionItem) => statusLabelOf(item.status),
    header: 'Status',
    id: 'status',
  },
  { accessorKey: 'owner', header: 'Responsável' },
] as const

export const itemTableColumns: DataTableColumnDef<CollectionItem>[] = [
  ...columns,
]

export const itemGridColumns: DataGridColumnDef<CollectionItem>[] = [...columns]

export const layoutModes: readonly ViewSettingsMode<CollectionLayout>[] = [
  { icon: TableIcon, label: 'Tabela', value: 'datatable' },
  { icon: RowsIcon, label: 'Lista', value: 'list' },
  { icon: TableIcon, label: 'Planilha', value: 'datagrid' },
  { icon: CardsIcon, label: 'Galeria', value: 'gallery' },
  { icon: GridFourIcon, label: 'Kanban', value: 'kanban' },
  { icon: CalendarDotsIcon, label: 'Calendário', value: 'calendar' },
]

export const renderItemRow = (item: CollectionItem) => (
  <ListRow>
    <ListRowBody>
      <ListRowTitle>{item.title}</ListRowTitle>
      <ListRowDescription>{item.owner}</ListRowDescription>
    </ListRowBody>
  </ListRow>
)

export const renderItemCard = (item: CollectionItem) => (
  <Card>
    <CardHeader>
      <CardTitle>{item.title}</CardTitle>
      <CardDescription>{item.owner}</CardDescription>
    </CardHeader>
  </Card>
)

export const renderItemKanbanCard = (item: CollectionItem) => (
  <KanbanCard>
    <KanbanCardHeader>
      <KanbanCardTitle>{item.title}</KanbanCardTitle>
      <KanbanCardDescription>{item.owner}</KanbanCardDescription>
    </KanbanCardHeader>
  </KanbanCard>
)

export const itemCalendar: CollectionCalendarViewProps<CollectionItem> = {
  anchor: new Date('2026-10-14T12:00:00.000Z'),
  getRecordSchedule: (item) => ({
    end: null,
    isAllDay: true,
    start: new Date(`${item.day}T12:00:00.000Z`),
  }),
  mode: 'month',
  renderRecord: (item) => (
    <CalendarEventChip>
      <CalendarEventChipTitle>{item.title}</CalendarEventChipTitle>
    </CalendarEventChip>
  ),
  timeZone: 'UTC',
}
