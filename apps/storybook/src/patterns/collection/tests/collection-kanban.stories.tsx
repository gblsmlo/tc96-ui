import { PlusIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { ptBRVocabularyLabels } from '@tc96/primitives/lib/vocabulary'
import {
  Collection,
  type CollectionKanbanGroupProps,
  type CollectionProps,
  collectionType,
  defineCollection,
  defineCollectionParts,
} from '@tc96/patterns'
import { useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import {
  boardParts,
  boardView,
  type Entry,
  entries,
  entryCatalogs,
} from './collection-test-fixtures.tsx'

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
  cells: boardParts.cells,
  icons: boardParts.icons,
  records: boardParts.records,
  slots: { kanbanGroup: EntryGroupCreate },
})

function OwnerBoard(
  props: Omit<OwnerBoardProps, 'definition' | 'parts' | 'records'>,
) {
  const [records, setRecords] = useState<Entry[]>(entries)
  return (
    <Collection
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

const meta = {
  component: OwnerBoard,
  parameters: { layout: 'padded' },
  tags: ['!dev', '!autodocs'],
  title: 'Patterns/Collection/Tests/Kanban',
} satisfies Meta<typeof OwnerBoard>

export default meta

type Story = StoryObj<typeof meta>

const labels = ptBRVocabularyLabels
const onAction = fn()
const onStateChange = fn()

const clearReports = () => {
  onAction.mockClear()
  onStateChange.mockClear()
}

const titleOf = (id: string) =>
  entries.find((entry) => entry.id === id)?.title ?? id

const startsWith = (text: string) =>
  new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)

const columnOf = (container: HTMLElement, name: string) =>
  within(within(container).getByRole('region', { name }))

const dragHandleName = (id: string) => `Mover card ${titleOf(id)}`

const dragOverlay = () => document.querySelector('[data-dnd-overlay]')

const chooseGrouping = async (container: HTMLElement, grouping: string) => {
  await userEvent.click(
    within(container).getByRole('button', {
      name: startsWith(labels.viewSettings.display),
    }),
  )
  const menu = within(await screen.findByRole('menu'))
  await userEvent.click(
    menu.getByRole('menuitem', {
      name: startsWith(labels.viewSettings.groupBy),
    }),
  )
  await userEvent.click(
    await screen.findByRole('menuitemradio', { name: startsWith(grouping) }),
  )
  await userEvent.keyboard('{Escape}')
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

export const Default: Story = {
  name: 'Kanban',
}

export const GroupSlotReportsOnce: Story = {
  args: { onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const legal = await waitFor(() => columnOf(canvasElement, 'Jurídico'))
    for (const area of ['Jurídico', 'Financeiro', 'Comercial']) {
      await expect(
        columnOf(canvasElement, area).getByRole('button', {
          name: `Nova entrada em ${area}`,
        }),
      ).toBeVisible()
    }
    await userEvent.click(
      legal.getByRole('button', { name: 'Nova entrada em Jurídico' }),
    )
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith({
      event: 'createIn',
      payload: 'legal',
      type: 'event',
    })
    await expect(onStateChange).not.toHaveBeenCalled()
  },
}

export const NonMovableGrouping: Story = {
  args: { onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const legal = await waitFor(() => columnOf(canvasElement, 'Jurídico'))
    // The drag handle shows on hover or focus only, so it is present, not visible.
    await expect(
      legal.getByRole('button', { name: dragHandleName('e1') }),
    ).toBeInTheDocument()

    await chooseGrouping(canvasElement, 'Responsável')
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ groupBy: 'owner', layout: 'kanban' }),
      { groupBy: 'owner', type: 'groupBy' },
    )
    const marina = await waitFor(() => columnOf(canvasElement, 'Marina Costa'))
    await expect(marina.getByText(titleOf('e1'))).toBeVisible()
    await expect(
      within(canvasElement).queryAllByRole('button', { name: /^Mover card / }),
    ).toHaveLength(0)
    await expect(
      marina.getByRole('button', { name: 'Nova entrada em Marina Costa' }),
    ).toBeVisible()

    await chooseGrouping(canvasElement, 'Área')
    clearReports()
    const legalAgain = await waitFor(() => columnOf(canvasElement, 'Jurídico'))
    legalAgain.getByRole('button', { name: dragHandleName('e1') }).focus()
    await userEvent.keyboard('[Space]')
    await waitFor(() => expect(dragOverlay()).not.toBeEmptyDOMElement())
    await userEvent.keyboard('[ArrowRight]')
    await userEvent.keyboard('[Space]')
    await waitFor(() => expect(dragOverlay()).toBeEmptyDOMElement())
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith({
      groupBy: 'area',
      id: 'e1',
      to: 'finance',
      type: 'move',
    })
    await expect(onStateChange).not.toHaveBeenCalled()
  },
}
