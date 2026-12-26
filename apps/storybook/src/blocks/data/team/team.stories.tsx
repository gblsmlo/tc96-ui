import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Team1,
  type TeamMember,
  type Team1Props,
  teamCatalogsOf,
} from '@tc96/blocks/data/team/team-1'
import {
  Team2 as Team2Block,
  type Team2Props,
} from '@tc96/blocks/data/team/team-2'
import { initialCollectionState } from '@tc96/patterns/collection/core'
import { useMemo, useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import type { CollectionScreenAction } from '../shared/collection-resource.ts'
import { storedStory } from '../shared/stored-story.ts'
import { members, membersFor } from './fixtures/team.ts'
import { teamWorkload } from './fixtures/team-2.ts'
import { team1DefinitionPtBr } from './fixtures/team-1-definition-texts.ts'
import { membersResource, workloadResource } from './fixtures/team-api.ts'
import { savedPreferenceStory } from '../shared/saved-preference.tsx'

type TeamStoryArgs = Omit<Team1Props, 'records'> & {
  /** Every member; the story filters, sorts and pages them as a server would. */
  members: readonly TeamMember[]
}

function TeamScreen({
  members: all,
  onAction,
  onStateChange,
  showPaused: firstShowPaused,
  ...props
}: TeamStoryArgs) {
  const [state, setState] = useState(() =>
    initialCollectionState(team1DefinitionPtBr),
  )
  const [showPaused, setShowPaused] = useState(firstShowPaused)
  const catalogs = useMemo(() => teamCatalogsOf(all), [all])
  const list = membersFor(all, state)
  const { page, pageSize } = state

  return (
    <Team1
      definition={team1DefinitionPtBr}
      locale="pt-BR"
      {...props}
      catalogs={catalogs}
      onAction={(action) => {
        onAction?.(action)
        if (action.type === 'event' && action.event === 'showPaused')
          setShowPaused(action.payload)
      }}
      onStateChange={(next, change) => {
        onStateChange?.(next, change)
        setState(next)
      }}
      pageCount={Math.max(1, Math.ceil(list.length / pageSize))}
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
  },
  component: metaComponent<TeamStoryArgs>(Team1),
  parameters: {
    docs: {
      usage: `
import { Team1, teamCatalogsOf } from '@tc96/blocks/data/team/team-1'

export function TeamScreen({ members, state, onStateChange, onAction }) {
  return (
    <Team1
      catalogs={teamCatalogsOf(members.all)}
      onAction={onAction}
      onStateChange={onStateChange}
      pageCount={Math.ceil(members.total / state.pageSize)}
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
  render: (args) => <TeamScreen locale="pt-BR" {...args} />,
  subcomponents: { Team2: metaComponent<Team2Props>(Team2Block) },
  title: 'Blocks/Data/Team',
} satisfies Meta<TeamStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

function StoredTeam({
  members: _members,
  onAction,
  showPaused: firstShowPaused,
  ...props
}: TeamStoryArgs) {
  const [showPaused, setShowPaused] = useState(firstShowPaused)
  return (
    <CollectionScreen
      locale="pt-BR"
      {...props}
      block={Team1}
      catalogs={memberCatalogs}
      onAction={(action: CollectionScreenAction) => {
        onAction?.(action as never)
        if (action.event === 'showPaused')
          setShowPaused(action.payload as boolean)
      }}
      resource={membersResource}
      showPaused={showPaused}
    />
  )
}

const memberCatalogs = teamCatalogsOf(members)

export const Default: Story = {
  ...storedStory(membersResource),
  name: 'Team1',
  render: (args) => <StoredTeam {...args} />,
}

export const Team2: StoryObj<Team2Props> = {
  ...storedStory(workloadResource),
  args: {
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    records: teamWorkload,
  },
  name: 'Team2',
  render: (args) => (
    <CollectionScreen
      {...args}
      block={Team2Block}
      resource={workloadResource}
    />
  ),
}

const startsWith = (text: string) =>
  new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)

const tableOf = (container: HTMLElement) =>
  waitFor(() =>
    within(container).getByRole('table', {
      name: team1DefinitionPtBr.texts.title,
    }),
  )

const openDisplay = async (container: HTMLElement) => {
  await userEvent.click(
    within(container).getByRole('button', {
      name: startsWith(team1DefinitionPtBr.texts.display),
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
    await expect(dataRows(table)).toHaveLength(12)
    await expect(
      within(table).queryByRole('columnheader', {
        name: team1DefinitionPtBr.labels.columns.location,
      }),
    ).toBeNull()
    await expect(within(canvasElement).getByText('1–12 de 12')).toBeVisible()
    await expect(
      within(table).queryByRole('button', { name: /^Abrir / }),
    ).toBeNull()
    await expect(
      within(canvasElement).queryByRole('switch', {
        name: team1DefinitionPtBr.texts.pausedMembers,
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
      team1DefinitionPtBr.labels.sorts.rating,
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
        name: team1DefinitionPtBr.labels.columns.member,
      }),
    ).toBeNull()
    await userEvent.click(
      menu.getByRole('menuitemcheckbox', {
        name: team1DefinitionPtBr.labels.columns.role,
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
          name: team1DefinitionPtBr.labels.columns.role,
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
      team1DefinitionPtBr.labels.filters.role,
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

const pickPageSize = async (canvasElement: HTMLElement, size: string) => {
  await userEvent.click(
    within(canvasElement).getByRole('combobox', { name: 'Linhas por página' }),
  )
  await userEvent.click(await screen.findByRole('option', { name: size }))
}

export const PageReportsOnce: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await pickPageSize(canvasElement, '10')
    await userEvent.click(
      canvas.getByRole('button', { name: 'Próxima página' }),
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(2)
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ page: 2, pageSize: 10 }),
      { page: 2, type: 'page' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await waitFor(() => expect(canvas.getByText('11–12 de 12')).toBeVisible())
  },
  tags: ['!dev', '!autodocs'],
}

export const PageSizeReportsOnce: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const size = canvas.getByRole('combobox', { name: 'Linhas por página' })
    await expect(size).toHaveTextContent('20')
    await userEvent.click(size)
    const options = await screen.findAllByRole('option')
    await expect(options.map((option) => option.textContent)).toEqual([
      '10',
      '20',
      '50',
    ])
    await userEvent.click(await screen.findByRole('option', { name: '10' }))
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ page: 1, pageSize: 10 }),
      { pageSize: 10, type: 'pageSize' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await waitFor(() => expect(canvas.getByText('1–10 de 12')).toBeVisible())
    await expect(dataRows(await tableOf(canvasElement))).toHaveLength(10)
  },
  tags: ['!dev', '!autodocs'],
}

export const ShowPausedReportsAnEvent: Story = {
  args: { showPaused: false },
  play: async ({ args, canvasElement }) => {
    const toggle = within(canvasElement).getByRole('switch', {
      name: team1DefinitionPtBr.texts.pausedMembers,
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
        name: team1DefinitionPtBr.texts.title,
      }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const EmptyShowsTheMessage: Story = {
  args: { members: [] },
  play: async ({ canvasElement }) => {
    await expect(
      await within(canvasElement).findByText(team1DefinitionPtBr.texts.empty),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const Team2SavesThePreference: StoryObj<Team2Props> =
  savedPreferenceStory(workloadResource, { pageSize: 50 }, Team2)
