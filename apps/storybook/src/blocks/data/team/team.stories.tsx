import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Team,
  type TeamMember,
  type TeamProps,
  teamCatalogsOf,
  teamView,
} from '@tc96/ui/blocks/data/team'
import {
  type CollectionViewChangeOf,
  initialCollectionViewState,
} from '@tc96/ui/patterns/collection-view/core'
import { useMemo, useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { members, membersFor, pageSizeOptions } from './fixtures/team.ts'

type TeamStoryArgs = Omit<TeamProps, 'records'> & {
  /** Every member; the story filters, sorts and pages them as a server would. */
  members: readonly TeamMember[]
}

const resetsPage = new Set<CollectionViewChangeOf<typeof teamView>['type']>([
  'clearFilters',
  'filter',
  'resetSettings',
  'sort',
])

function TeamScreen({
  members: all,
  onAction,
  onStateChange,
  pageSize: firstPageSize = 8,
  showPaused: firstShowPaused,
  ...props
}: TeamStoryArgs) {
  const [state, setState] = useState(() => initialCollectionViewState(teamView))
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(firstPageSize)
  const [showPaused, setShowPaused] = useState(firstShowPaused)
  const catalogs = useMemo(() => teamCatalogsOf(all), [all])
  const list = membersFor(all, state)

  return (
    <Team
      {...props}
      catalogs={catalogs}
      onAction={(action) => {
        onAction?.(action)
        if (action.type !== 'event') return
        if (action.event === 'page') setPage(action.payload)
        if (action.event === 'pageSize') {
          setPageSize(action.payload)
          setPage(1)
        }
        if (action.event === 'showPaused') setShowPaused(action.payload)
      }}
      onStateChange={(next, change) => {
        onStateChange?.(next, change)
        setState(next)
        if (resetsPage.has(change.type)) setPage(1)
      }}
      page={page}
      pageCount={Math.max(1, Math.ceil(list.length / pageSize))}
      pageSize={pageSize}
      records={list.slice((page - 1) * pageSize, page * pageSize)}
      showPaused={showPaused}
      state={state}
      total={list.length}
    />
  )
}

const meta = {
  args: {
    members,
    onAction: fn(),
    onStateChange: fn(),
    pageSize: 8,
    pageSizeOptions,
  },
  component: metaComponent<TeamStoryArgs>(Team),
  parameters: {
    docs: {
      usage: `
import { Team, teamCatalogsOf } from '@tc96/ui/blocks/data/team'

export function TeamScreen({ members, page, pageSize, state, onStateChange, onAction }) {
  return (
    <Team
      catalogs={teamCatalogsOf(members.all)}
      onAction={onAction}
      onStateChange={onStateChange}
      page={page}
      pageCount={Math.ceil(members.total / pageSize)}
      pageSize={pageSize}
      records={members.page}
      state={state}
      total={members.total}
    />
  )
}
`,
    },
    layout: 'padded',
  },
  render: (args) => <TeamScreen {...args} />,
  title: 'Blocks/Data/Team',
} satisfies Meta<TeamStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Team',
}

const startsWith = (text: string) =>
  new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)

const tableOf = (container: HTMLElement) =>
  waitFor(() =>
    within(container).getByRole('table', { name: teamView.texts.title }),
  )

const openDisplay = async (container: HTMLElement) => {
  await userEvent.click(
    within(container).getByRole('button', {
      name: startsWith(teamView.texts.display),
    }),
  )
  return within(await screen.findByRole('menu'))
}

const chooseInDisplay = async (
  container: HTMLElement,
  item: string,
  option: string,
) => {
  const menu = await openDisplay(container)
  await userEvent.click(menu.getByRole('menuitem', { name: startsWith(item) }))
  await userEvent.click(
    await screen.findByRole('menuitemradio', { name: startsWith(option) }),
  )
}

const closeMenus = async () => {
  await userEvent.keyboard('{Escape}')
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

const dataRows = (table: HTMLElement) =>
  within(table).getAllByRole('row').slice(1)

export const ShowsTheFirstPage: Story = {
  play: async ({ args, canvasElement }) => {
    const table = await tableOf(canvasElement)
    await expect(dataRows(table)).toHaveLength(8)
    await expect(
      within(table).queryByRole('columnheader', {
        name: teamView.labels.columns.location,
      }),
    ).toBeNull()
    await expect(within(canvasElement).getByText('1–8 de 12')).toBeVisible()
    await expect(
      within(table).queryByRole('button', { name: /^Abrir / }),
    ).toBeNull()
    await expect(
      within(canvasElement).queryByRole('switch', {
        name: teamView.texts.pausedMembers,
      }),
    ).toBeNull()
    await expect(args.onStateChange).not.toHaveBeenCalled()
    await expect(args.onAction).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const SortReportsOnce: Story = {
  play: async ({ args, canvasElement }) => {
    await chooseInDisplay(
      canvasElement,
      'Ordenação',
      teamView.labels.sorts.rating,
    )
    await closeMenus()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ sort: { direction: 'asc', id: 'rating' } }),
      { sort: { direction: 'asc', id: 'rating' }, type: 'sort' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    const [first] = dataRows(await tableOf(canvasElement))
    await waitFor(() => expect(first).toHaveTextContent('Isabela Cruz'))
  },
  tags: ['!dev', '!autodocs'],
}

export const DensityReportsOnce: Story = {
  play: async ({ args, canvasElement }) => {
    await chooseInDisplay(canvasElement, 'Altura das linhas', 'Compacta')
    await closeMenus()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ density: 'compact' }),
      { density: 'compact', type: 'density' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const HiddenColumnReportsOnce: Story = {
  play: async ({ args, canvasElement }) => {
    const table = await tableOf(canvasElement)
    const menu = await openDisplay(canvasElement)
    await expect(
      menu.queryByRole('menuitemcheckbox', {
        name: teamView.labels.columns.member,
      }),
    ).toBeNull()
    await userEvent.click(
      menu.getByRole('menuitemcheckbox', {
        name: teamView.labels.columns.role,
      }),
    )
    await closeMenus()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        visibleColumns: [
          'member',
          'team',
          'rating',
          'lastSeen',
          'activity',
          'joined',
        ],
      }),
      expect.objectContaining({ type: 'visibleColumns' }),
    )
    await waitFor(() =>
      expect(
        within(table).queryByRole('columnheader', {
          name: teamView.labels.columns.role,
        }),
      ).toBeNull(),
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const FilterReportsOnce: Story = {
  play: async ({ args, canvasElement }) => {
    await chooseInDisplay(
      canvasElement,
      teamView.labels.filters.role,
      'Administrador',
    )
    await closeMenus()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ filters: { role: 'Administrador' } }),
      { filter: 'role', type: 'filter', value: 'Administrador' },
    )
    const table = await tableOf(canvasElement)
    await waitFor(() =>
      expect(
        dataRows(table).every((row) =>
          row.textContent?.includes('Administrador'),
        ),
      ).toBe(true),
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const PageReportsAnEvent: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Próxima página' }),
    )
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      event: 'page',
      payload: 2,
      type: 'event',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
    await waitFor(() => expect(canvas.getByText('9–12 de 12')).toBeVisible())
  },
  tags: ['!dev', '!autodocs'],
}

export const PageSizeReportsAnEvent: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      canvas.getByRole('combobox', { name: teamView.texts.pageSize }),
    )
    await userEvent.click(await screen.findByRole('option', { name: '4' }))
    await expect(args.onAction).toHaveBeenCalledWith({
      event: 'pageSize',
      payload: 4,
      type: 'event',
    })
    await waitFor(() => expect(canvas.getByText('1–4 de 12')).toBeVisible())
  },
  tags: ['!dev', '!autodocs'],
}

export const ShowPausedReportsAnEvent: Story = {
  args: { showPaused: false },
  play: async ({ args, canvasElement }) => {
    const toggle = within(canvasElement).getByRole('switch', {
      name: teamView.texts.pausedMembers,
    })
    await expect(toggle).not.toBeChecked()
    await userEvent.click(toggle)
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      event: 'showPaused',
      payload: true,
      type: 'event',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
    await waitFor(() => expect(toggle).toBeChecked())
  },
  tags: ['!dev', '!autodocs'],
}

export const SavePreferenceReportsTheState: Story = {
  play: async ({ args, canvasElement }) => {
    const untouched = await openDisplay(canvasElement)
    await expect(
      untouched.getByRole('menuitem', { name: 'Salvar preferência' }),
    ).toHaveAttribute('aria-disabled', 'true')
    await closeMenus()
    await chooseInDisplay(canvasElement, 'Altura das linhas', 'Compacta')
    await closeMenus()
    const menu = await openDisplay(canvasElement)
    await userEvent.click(
      menu.getByRole('menuitem', { name: 'Salvar preferência' }),
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      state: expect.objectContaining({ density: 'compact', sort: null }),
      type: 'savePreference',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const ErrorReportsRetry: Story = {
  args: { error: true },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      await within(canvasElement).findByRole('button', {
        name: 'Tentar novamente',
      }),
    )
    await expect(args.onAction).toHaveBeenCalledWith({ type: 'retry' })
  },
  tags: ['!dev', '!autodocs'],
}

export const PendingShowsSkeletonRows: Story = {
  args: { members: [], pending: true },
  play: async ({ canvasElement }) => {
    await expect(
      await within(canvasElement).findByRole('heading', {
        name: teamView.texts.title,
      }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const EmptyShowsTheMessage: Story = {
  args: { members: [] },
  play: async ({ canvasElement }) => {
    await expect(
      await within(canvasElement).findByText(teamView.texts.empty),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}
