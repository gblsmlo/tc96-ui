import {
  CalendarDotsIcon,
  CardsIcon,
  GridFourIcon,
  RowsIcon,
  TableIcon,
} from '@phosphor-icons/react'
import {
  type CollectionLayout,
  type CollectionRecords,
  type DataGridColumnDef,
  type DataTableColumnDef,
  EventChip,
  EventChipTitle,
  KanbanCard,
  KanbanCardDescription,
  KanbanCardHeader,
  KanbanCardTitle,
  ListRow,
  ListRowBody,
  ListRowDescription,
  ListRowTitle,
  type ViewSettingsMode,
} from '@tc96/patterns'
import type { CollectionCalendarViewProps } from '@tc96/patterns/collection/composition/collection-layout-outlet'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@tc96/primitives/card'
import {
  createPriorityOptions,
  createStatusOptions,
} from '@tc96/primitives/lib/vocabulary'
import {
  priorityLabels,
  statusLabels,
} from '../../../vocabulary/pt-br/vocabulary.ts'

export const itemStatusOptions = createStatusOptions(
  ['todo', 'in-progress', 'done'],
  statusLabels,
)

export const itemPriorityOptions = createPriorityOptions(
  ['high', 'medium', 'low'],
  priorityLabels,
)

export type ItemStatus = (typeof itemStatusOptions)[number]['value']

export type ItemPriority = (typeof itemPriorityOptions)[number]['value']

export interface CollectionItem {
  billable: boolean
  day: string
  end: string | null
  hours: number
  id: string
  isAllDay: boolean
  owner: string
  priority: ItemPriority
  start: string
  status: ItemStatus
  title: string
}

export const itemOwners = [
  'Ana Lima',
  'Bruno Reis',
  'Carla Souza',
  'Diego Alves',
]

type ItemRow = [
  status: ItemStatus,
  priority: ItemPriority,
  day: string,
  time: string | null,
  minutes: number | null,
  hours: number,
  billable: boolean,
]

const itemRows: ItemRow[] = [
  ['todo', 'high', '2026-10-12', '09:00', 90, 120, true],
  ['in-progress', 'medium', '2026-10-12', '14:00', 60, 80, true],
  ['done', 'low', '2026-10-13', null, null, 210, false],
  ['todo', 'medium', '2026-10-14', '10:00', 30, 64, true],
  ['in-progress', 'high', '2026-10-14', '10:15', 45, 96, true],
  ['done', 'low', '2026-10-14', '16:00', null, 40, false],
  ['todo', 'low', '2026-10-15', '11:00', 120, 56, false],
  ['in-progress', 'medium', '2026-10-16', '09:30', 60, 150, true],
  ['done', 'high', '2026-10-05', '13:00', 60, 30, true],
  ['todo', 'medium', '2026-10-21', null, null, 24, false],
  ['in-progress', 'low', '2026-10-26', '15:00', 90, 72, true],
  ['done', 'medium', '2026-10-14', '18:00', 60, 48, false],
]

export const collectionItems: readonly CollectionItem[] = itemRows.map(
  ([status, priority, day, time, minutes, hours, billable], index) => {
    const start = `${day}T${time ?? '12:00'}:00.000Z`
    return {
      billable,
      day,
      end: minutes
        ? new Date(Date.parse(start) + minutes * 60_000).toISOString()
        : null,
      hours,
      id: `item-${index + 1}`,
      isAllDay: time === null,
      owner: itemOwners[index % itemOwners.length],
      priority,
      start,
      status,
      title: `Item ${index + 1}`,
    }
  },
)

export const statusLabelOf = (status: ItemStatus) =>
  itemStatusOptions.find((option) => option.value === status)?.label ?? status

export const createItemCollection = (
  records: readonly CollectionItem[],
): CollectionRecords<CollectionItem> => ({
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

export const itemSchedule = (item: CollectionItem) => ({
  end: item.end ? new Date(item.end) : null,
  isAllDay: item.isAllDay,
  start: new Date(item.start),
})

export const itemCalendar: CollectionCalendarViewProps<CollectionItem> = {
  anchor: new Date('2026-10-14T12:00:00.000Z'),
  getRecordSchedule: itemSchedule,
  mode: 'month',
  renderRecord: (item) => (
    <EventChip>
      <EventChipTitle>{item.title}</EventChipTitle>
    </EventChip>
  ),
  timeZone: 'UTC',
}
