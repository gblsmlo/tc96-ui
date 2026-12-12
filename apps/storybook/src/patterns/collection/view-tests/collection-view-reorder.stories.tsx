import type { Meta, StoryObj } from '@storybook/react-vite'
import { ptBRVocabularyLabels } from '@tc96/ui/lib/vocabulary'
import {
  CollectionView,
  type CollectionViewAction,
  type CollectionViewCellProps,
  type CollectionViewProps,
  collectionViewType,
  defineCollectionParts,
  defineCollectionView,
} from '@tc96/ui/patterns'
import { useState } from 'react'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { sleep } from '../../../test-utils/sleep'

interface Rule {
  readonly id: string
  readonly name: string
  readonly team: string
}

const rulesView = defineCollectionView({
  columns: [
    { grow: true, id: 'name', size: 280 },
    { id: 'team', size: 180 },
  ],
  key: 'rules',
  labels: {
    columns: { name: 'Regra', team: 'Equipe' },
    sorts: { name: 'Regra' },
  },
  layouts: { datatable: true },
  record: { key: 'id', label: 'name', type: collectionViewType<Rule>() },
  reorder: true,
  sorts: ['name'],
  texts: { title: 'Regras de roteamento' },
})

type RuleCellProps = CollectionViewCellProps<typeof rulesView>

function NameCell({ record }: RuleCellProps) {
  return <span className="truncate font-medium">{record.name}</span>
}

function TeamCell({ record }: RuleCellProps) {
  return <span className="truncate">{record.team}</span>
}

const rulesParts = defineCollectionParts(rulesView, {
  cells: { name: NameCell, team: TeamCell },
})

const initialRules: readonly Rule[] = [
  { id: 'r1', name: 'Clientes enterprise', team: 'Contas-chave' },
  { id: 'r2', name: 'Pedidos de reembolso', team: 'Financeiro' },
  { id: 'r3', name: 'Falhas de integração', team: 'Engenharia' },
  { id: 'r4', name: 'Demais solicitações', team: 'Atendimento' },
]

function moved<T>(items: readonly T[], from: number, to: number): T[] {
  const next = [...items]
  const [item] = next.splice(from, 1)
  if (item !== undefined) next.splice(to, 0, item)
  return next
}

type RulesProps = CollectionViewProps<typeof rulesView>

function Rules(props: Omit<RulesProps, 'definition' | 'parts' | 'records'>) {
  const [rules, setRules] = useState(initialRules)
  const report = props.onAction
  return (
    <CollectionView
      {...props}
      definition={rulesView}
      onAction={
        report &&
        ((action: CollectionViewAction<typeof rulesView>) => {
          report(action)
          if (action.type === 'reorder') {
            setRules((current) =>
              moved(current, action.fromIndex, action.toIndex),
            )
          }
        })
      }
      parts={rulesParts}
      records={rules}
    />
  )
}

const meta = {
  component: Rules,
  parameters: { layout: 'padded' },
  tags: ['!dev', '!autodocs'],
  title: 'Patterns/Collection/Tests/Reorder',
} satisfies Meta<typeof Rules>

export default meta

type Story = StoryObj<typeof meta>

const labels = ptBRVocabularyLabels.collection
const onAction = fn()
const onStateChange = fn()

const clearReports = () => {
  onAction.mockClear()
  onStateChange.mockClear()
}

const tableOf = (container: HTMLElement) =>
  within(container).getByRole('table', { name: rulesView.texts.title })

const handleLabel = (name: string) =>
  labels.reorderHandle.replace('{label}', name)

const handles = (container: HTMLElement) =>
  within(tableOf(container)).getAllByRole('button', {
    name: new RegExp(`^${handleLabel('')}`),
  })

const ruleNames = (container: HTMLElement) =>
  within(tableOf(container))
    .getAllByRole('row')
    .slice(1)
    .map(
      (row) =>
        initialRules.find((rule) => row.textContent?.includes(rule.name))?.name,
    )

const liveRegionText = () =>
  [...document.querySelectorAll('[id^="dnd-kit-announcement"]')].at(-1)
    ?.textContent ?? ''

const firstHandle = async (container: HTMLElement) => {
  const handle = await waitFor(() =>
    within(tableOf(container)).getByRole('button', {
      name: handleLabel('Clientes enterprise'),
    }),
  )
  await waitFor(() => expect(handle).toBeEnabled())
  return handle
}

export const Default: Story = {
  args: { onAction: fn() },
  name: 'Reorder',
}

export const KeyboardReportsOneReorder: Story = {
  args: { onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    await expect(
      within(tableOf(canvasElement)).getByRole('columnheader', {
        name: labels.reorderColumn,
      }),
    ).toBeInTheDocument()
    const handle = await firstHandle(canvasElement)
    await waitFor(() => expect(handle).toHaveAttribute('aria-pressed', 'false'))
    handle.focus()
    await userEvent.keyboard(' ')
    await waitFor(() =>
      expect(liveRegionText()).toBe(
        'Pegou Clientes enterprise na posição 1 de 4.',
      ),
    )
    await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard(' ')

    await waitFor(() => expect(onAction).toHaveBeenCalledTimes(1))
    await expect(onAction).toHaveBeenCalledWith({
      fromIndex: 0,
      id: 'r1',
      overId: 'r2',
      toIndex: 1,
      type: 'reorder',
    })
    await expect(onStateChange).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(ruleNames(canvasElement)).toEqual([
        'Pedidos de reembolso',
        'Clientes enterprise',
        'Falhas de integração',
        'Demais solicitações',
      ]),
    )
    await expect(liveRegionText()).toBe(
      'Soltou Clientes enterprise na posição 2 de 4.',
    )
  },
}

export const EscapeReportsNothing: Story = {
  args: { onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const handle = await firstHandle(canvasElement)
    handle.focus()
    await userEvent.keyboard(' ')
    await userEvent.keyboard('{ArrowDown}')
    await userEvent.keyboard('{Escape}')

    await waitFor(() =>
      expect(liveRegionText()).toBe(
        'Movimento de Clientes enterprise cancelado.',
      ),
    )
    await expect(onAction).not.toHaveBeenCalled()
    await expect(onStateChange).not.toHaveBeenCalled()
    await expect(ruleNames(canvasElement)[0]).toBe('Clientes enterprise')
  },
}

export const PointerDragReportsOneReorder: Story = {
  args: { onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const handle = await firstHandle(canvasElement)
    const target = within(tableOf(canvasElement)).getByText(
      'Falhas de integração',
    )
    const from = handle.getBoundingClientRect()
    const to = target.getBoundingClientRect()
    const center = { x: from.x + from.width / 2, y: from.y + from.height / 2 }
    const over = { x: center.x, y: to.y + to.height / 2 }
    const user = userEvent.setup({ pointerEventsCheck: 0 })
    await user.pointer({ coords: center, keys: '[MouseLeft>]', target: handle })
    await user.pointer({ coords: { x: center.x, y: center.y + 12 } })
    await sleep(100)
    await user.pointer({ coords: over })
    await sleep(200)
    await user.pointer({ coords: { x: over.x, y: over.y + 2 } })
    await sleep(200)
    await user.pointer({ keys: '[/MouseLeft]' })

    await waitFor(() => expect(onAction).toHaveBeenCalledTimes(1))
    await expect(onAction.mock.calls[0]?.[0]).toMatchObject({
      fromIndex: 0,
      id: 'r1',
      type: 'reorder',
    })
    await expect(onStateChange).not.toHaveBeenCalled()
  },
}

export const SortedRecordsDisableTheHandles: Story = {
  args: {
    defaultState: { sort: { direction: 'asc', id: 'name' } },
    onAction,
  },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(handles(canvasElement)).toHaveLength(4))
    for (const handle of handles(canvasElement)) {
      await expect(handle).toBeDisabled()
    }
  },
}

export const WithoutOnActionTheHandlesAreDisabled: Story = {
  args: { onAction: undefined },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(handles(canvasElement)).toHaveLength(4))
    for (const handle of handles(canvasElement)) {
      await expect(handle).toBeDisabled()
    }
  },
}
