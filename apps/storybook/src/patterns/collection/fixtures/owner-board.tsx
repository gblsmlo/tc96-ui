import { PlusIcon } from '@phosphor-icons/react'
import {
  Collection,
  type CollectionKanbanGroupProps,
  type CollectionProps,
  collectionType,
  defineCollection,
  defineCollectionParts,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'
import {
  type Entry,
  EntryKanbanCard,
  EntryRow,
  boardView,
  entries,
  entriesParts,
  entryCatalogs,
  entryCells,
} from '../collection-fixtures'

const ownerBoardView = defineCollection({
  ...boardView,
  events: { createIn: collectionType<string | null>() },
  groupings: {
    ...boardView.groupings,
    owner: {
      field: 'owner',
      options: ['Ana Lima', 'Marina Costa', 'Paulo Reis', 'Rui Matos'],
    },
  },
  labels: {
    ...boardView.labels,
    groupings: { area: 'Área', owner: 'Responsável' },
  },
})

type OwnerBoardProps = CollectionProps<typeof ownerBoardView>

function EntryGroupCreate({
  group,
  report,
}: CollectionKanbanGroupProps<typeof ownerBoardView>) {
  return (
    <>
      <span className="text-muted-foreground text-xs tabular-nums">
        {group.records.filter((record) => !record.read).length} não lidas
      </span>
      <Button
        aria-label={`Nova entrada em ${group.label}`}
        onClick={() =>
          report({ event: 'createIn', payload: group.value, type: 'event' })
        }
        size="icon-sm"
        variant="ghost"
      >
        <PlusIcon aria-hidden="true" />
      </Button>
    </>
  )
}

const ownerBoardParts = defineCollectionParts(ownerBoardView, {
  cells: entryCells,
  icons: entriesParts.icons,
  records: { kanban: EntryKanbanCard, list: EntryRow },
  slots: { kanbanGroup: EntryGroupCreate },
})

export function OwnerBoard(
  props: Omit<OwnerBoardProps, 'definition' | 'parts' | 'records'>,
) {
  const [records, setRecords] = useState<Entry[]>(entries)
  return (
    <Collection
      locale="pt-BR"
      catalogs={entryCatalogs}
      defaultState={{ layout: 'kanban' }}
      {...props}
      definition={ownerBoardView}
      onAction={(action) => {
        props.onAction?.(action)
        if (action.type !== 'move' || action.to === null) return
        const area = action.to as Entry['area']
        setRecords((current) =>
          current.map((entry) =>
            entry.id === action.id ? { ...entry, area } : entry,
          ),
        )
      }}
      parts={ownerBoardParts}
      records={records}
    />
  )
}
