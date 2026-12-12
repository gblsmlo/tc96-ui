import type { Meta, StoryObj } from '@storybook/react-vite'
import { ptBRVocabularyLabels } from '@tc96/ui/lib/vocabulary'
import {
  CollectionView,
  type CollectionViewCellProps,
  type CollectionViewProps,
  type CollectionViewStateOf,
  collectionViewType,
  defineCollectionParts,
  defineCollectionView,
  initialCollectionViewState,
} from '@tc96/ui/patterns'
import { useMemo, useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'

interface Member {
  readonly id: string
  readonly name: string
  readonly role: string
}

const membersView = defineCollectionView({
  columns: [
    { grow: true, id: 'name', size: 260 },
    { id: 'role', size: 200 },
  ],
  density: true,
  key: 'members',
  labels: { columns: { name: 'Pessoa', role: 'Cargo' } },
  layouts: { datatable: true },
  pageSizes: [10, 20, 50],
  pagination: true,
  record: { key: 'id', label: 'name', type: collectionViewType<Member>() },
  savePreference: true,
  texts: { title: 'Equipe' },
})

type MemberCellProps = CollectionViewCellProps<typeof membersView>

function NameCell({ record }: MemberCellProps) {
  return <span className="truncate font-medium">{record.name}</span>
}

function RoleCell({ record }: MemberCellProps) {
  return <span className="truncate">{record.role}</span>
}

const membersParts = defineCollectionParts(membersView, {
  cells: { name: NameCell, role: RoleCell },
})

const roles = ['Design', 'Engenharia', 'Produto'] as const

const members: readonly Member[] = Array.from({ length: 45 }, (_, index) => ({
  id: `m${index + 1}`,
  name: `Pessoa ${String(index + 1).padStart(2, '0')}`,
  role: roles[index % roles.length] ?? 'Design',
}))

type MembersState = CollectionViewStateOf<typeof membersView>
type MembersProps = CollectionViewProps<typeof membersView>

function Members({
  defaultState,
  onStateChange,
  ...props
}: Omit<
  MembersProps,
  'definition' | 'pageCount' | 'parts' | 'records' | 'state' | 'total'
>) {
  const [state, setState] = useState<MembersState>(() => ({
    ...initialCollectionViewState(membersView),
    ...defaultState,
  }))
  const first = (state.page - 1) * state.pageSize
  const records = useMemo(
    () => members.slice(first, first + state.pageSize),
    [first, state.pageSize],
  )
  return (
    <CollectionView
      {...props}
      definition={membersView}
      onStateChange={(next, change) => {
        setState(next)
        onStateChange?.(next, change)
      }}
      pageCount={Math.ceil(members.length / state.pageSize)}
      parts={membersParts}
      records={records}
      state={state}
      total={members.length}
    />
  )
}

const meta = {
  component: Members,
  parameters: { layout: 'padded' },
  tags: ['!dev', '!autodocs'],
  title: 'Patterns/Collection/Tests/PageSize',
} satisfies Meta<typeof Members>

export default meta

type Story = StoryObj<typeof meta>

const labels = ptBRVocabularyLabels
const onAction = fn()
const onStateChange = fn()

const clearReports = () => {
  onAction.mockClear()
  onStateChange.mockClear()
}

const startsWith = (text: string) =>
  new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)

const tableOf = (container: HTMLElement) =>
  waitFor(() =>
    within(container).getByRole('table', { name: membersView.texts.title }),
  )

const recordRowsOf = (table: HTMLElement) =>
  within(table).getAllByRole('row').slice(1)

const choosePageSize = async (container: HTMLElement, size: number) => {
  await userEvent.click(
    within(container).getByRole('combobox', {
      name: labels.collection.pageSize,
    }),
  )
  await userEvent.click(
    await screen.findByRole('option', { name: String(size) }),
  )
}

const closeMenus = async () => {
  await userEvent.keyboard('{Escape}')
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

const openDisplay = async (container: HTMLElement) => {
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  await userEvent.click(
    within(container).getByRole('button', {
      name: startsWith(labels.viewSettings.display),
    }),
  )
  return within(await screen.findByRole('menu'))
}

export const Default: Story = {
  name: 'Page size',
}

export const ChoosingRowsPerPageReportsOneChange: Story = {
  args: { defaultState: { page: 3 }, onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const canvas = within(canvasElement)
    const table = await tableOf(canvasElement)
    await expect(recordRowsOf(table)).toHaveLength(10)
    await expect(canvas.getByText('21–30 de 45')).toBeVisible()

    await choosePageSize(canvasElement, 20)

    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 1, pageSize: 20 }),
      { pageSize: 20, type: 'pageSize' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await waitFor(() => expect(recordRowsOf(table)).toHaveLength(20))
    await expect(canvas.getByText('1–20 de 45')).toBeVisible()
    await expect(canvas.getByText('1 / 3')).toBeVisible()
  },
}

export const SaveAndResetCountThePageSize: Story = {
  args: { onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const table = await tableOf(canvasElement)
    let menu = await openDisplay(canvasElement)
    await expect(
      menu.getByRole('menuitem', { name: labels.viewSettings.reset }),
    ).toHaveAttribute('aria-disabled', 'true')
    await closeMenus()

    await choosePageSize(canvasElement, 50)
    await waitFor(() => expect(recordRowsOf(table)).toHaveLength(45))
    clearReports()

    menu = await openDisplay(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', { name: labels.viewSettings.savePreference }),
    )
    await expect(onAction).toHaveBeenCalledTimes(1)
    await expect(onAction).toHaveBeenCalledWith({
      state: expect.objectContaining({ pageSize: 50 }),
      type: 'savePreference',
    })
    await expect(onStateChange).not.toHaveBeenCalled()
    await closeMenus()

    clearReports()
    menu = await openDisplay(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', { name: labels.viewSettings.reset }),
    )
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 1, pageSize: 10 }),
      { type: 'resetSettings' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await closeMenus()
    await waitFor(() => expect(recordRowsOf(table)).toHaveLength(10))
  },
}
