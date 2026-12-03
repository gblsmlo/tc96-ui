import type { Meta, StoryObj } from '@storybook/react-vite'
import { MenuItem } from '@tc96/ui/menu'
import {
  Action,
  CollectionToolbar,
  CollectionToolbarDescription,
  CollectionToolbarGroup,
  CollectionToolbarHeading,
  CollectionToolbarTitle,
  PresetsMenu,
} from '@tc96/ui/patterns'
import { ToolbarButton } from '@tc96/ui/toolbar'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { Slot } from '../../test-utils/anatomy-slot'
import { ToolbarCanvas } from './toolbar-canvas.tsx'
import {
  type ToolbarControls,
  toolbarControlArgs,
  toolbarControlArgTypes,
} from './toolbar-controls.ts'
import {
  AppointmentsToolbar,
  appointmentToday,
  CenterAndRightSlots,
  ComposedToolbar,
  DefaultSlots,
  formatAppointmentPeriod,
  GroupToolbar,
  HeadingAndViewMenusSlots,
  LeftCenterRightSlots,
  RightSideSlots,
  SearchFieldToolbar,
  SpreadsheetSettingsToolbar,
} from './toolbar-layouts.tsx'
import { ViewMenusToolbar } from './view-menus-toolbar.tsx'

const meta = {
  args: toolbarControlArgs,
  argTypes: toolbarControlArgTypes,
  component: CollectionToolbar,
  decorators: [ToolbarCanvas],
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedToolbar {...args} />,
  subcomponents: {
    CollectionToolbarDescription,
    CollectionToolbarGroup,
    CollectionToolbarHeading,
    CollectionToolbarTitle,
  },
  title: 'Patterns/CollectionToolbar',
} satisfies Meta<ToolbarControls>

export default meta

type Story = StoryObj<ToolbarControls>

export const Default: Story = {}

const describe = (story: string) => ({ docs: { description: { story } } })

export const Slots: Story = {
  render: () => <DefaultSlots />,
}

export const LeftCenterRight: Story = {
  parameters: describe(
    '`left` at the start, `center` at the midpoint of the bar and `right` at the end, with both sides sharing the remaining width. For a control that must stay centered whatever the width of the sides.',
  ),
  render: () => <LeftCenterRightSlots />,
}

export const CenterAndRight: Story = {
  parameters: describe(
    '`center` at the midpoint and `right` at the end; a hidden spacer holds the place of `left`. For a bar whose centered control has nothing on its start.',
  ),
  render: () => <CenterAndRightSlots />,
}

export const RightSide: Story = {
  parameters: describe(
    '`right` alone, at the end of the bar. For a bar that only carries the settings or the actions of the view.',
  ),
  render: () => <RightSideSlots />,
}

export const HeadingAndViewMenus: Story = {
  parameters: describe(
    'The heading in `left` and one control per view menu in `right`: the search first, then the filter with its count, the view switcher, the sort and the grouping, and the primary action last. For a collection screen that shows each view menu on its own instead of one view settings.',
  ),
  render: () => <HeadingAndViewMenusSlots />,
}

const toolbarIn = (canvasElement: HTMLElement, name = 'Controles da coleção') =>
  within(within(canvasElement).getByRole('toolbar', { name }))

export const TaskViews: Story = {
  parameters: describe(
    `The saved views of a task list, on the [Default](?path=/story/patterns-collectiontoolbar--slots) layout: the view switcher in \`left\`, with search, options and creation in its popover, and the view settings and the main action in \`right\`.`,
  ),
  render: () => (
    <ComposedToolbar
      {...toolbarControlArgs}
      switcher={{ create: true, options: true, search: true }}
    />
  ),
  play: async ({ canvasElement }) => {
    const toolbar = toolbarIn(canvasElement)
    await expect(
      toolbar.getByRole('button', { name: 'Pessoas contatadas recentemente' }),
    ).toBeVisible()
    await expect(
      toolbar.getByRole('button', { name: 'Exibição' }),
    ).toBeVisible()
    await expect(
      toolbar.getByRole('button', { name: 'Nova tarefa' }),
    ).toBeVisible()
  },
}

export const TasksHeader: Story = {
  parameters: describe(
    `The header of a task list with no saved views, on the [Default](?path=/story/patterns-collectiontoolbar--slots) layout: a heading with its description in \`left\`, the settings and the action in \`right\`.`,
  ),
  render: () => (
    <ComposedToolbar
      {...toolbarControlArgs}
      ariaLabel="Controles das tarefas"
      left="heading"
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('heading', { level: 2, name: 'Tarefas' }),
    ).toBeVisible()
    await expect(
      canvas.getByText('Acompanhe e organize o trabalho da equipe.'),
    ).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: 'Nova tarefa' }),
    ).toBeVisible()
  },
}

export const ContactsSearch: Story = {
  parameters: describe(
    `A contact list searched by name, on the [Default](?path=/story/patterns-collectiontoolbar--slots) layout: the search field in \`left\`, the sort and type filter and the action in \`right\`.`,
  ),
  render: () => <SearchFieldToolbar />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('searchbox', { name: 'Buscar contatos' }),
    ).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Exibição' })).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: 'Novo contato' }),
    ).toBeVisible()
  },
}

export const TasksSearchAtCenter: Story = {
  parameters: describe(
    `A task list whose search stays centered, on the [Left Center Right](?path=/story/patterns-collectiontoolbar--left-center-right) layout: the view switcher in \`left\`, the search field in \`center\` and the settings and the action in \`right\`.`,
  ),
  render: () => <ComposedToolbar {...toolbarControlArgs} center="search" />,
  play: async ({ canvasElement }) => {
    const toolbar = toolbarIn(canvasElement)
    await expect(
      toolbar.getByRole('searchbox', { name: 'Buscar tarefas' }),
    ).toBeVisible()
    await expect(
      toolbar.getByRole('button', { name: 'Pessoas contatadas recentemente' }),
    ).toBeVisible()
  },
}

export const DeadlineShortcuts: Story = {
  parameters: describe(
    `Deadline shortcuts over a task list, on the [Default](?path=/story/patterns-collectiontoolbar--slots) layout: a named group of buttons in \`left\` and the action in \`right\`.`,
  ),
  render: () => <GroupToolbar />,
  play: async ({ canvasElement }) => {
    const toolbar = toolbarIn(canvasElement)
    await expect(
      toolbar.getByRole('group', { name: 'Atalhos de prazo' }),
    ).toBeVisible()
    await expect(toolbar.getByRole('button', { name: 'Hoje' })).toBeVisible()
  },
}

export const SpreadsheetModes: Story = {
  parameters: describe(
    `A spreadsheet that switches between data table, data grid and kanban, on the [Right Side](?path=/story/patterns-collectiontoolbar--right-side) layout: only the view settings, with the three modes and the density.`,
  ),
  render: () => <SpreadsheetSettingsToolbar />,
  play: async ({ canvasElement }) => {
    await expect(
      toolbarIn(canvasElement).getByRole('button', { name: 'Exibição' }),
    ).toBeVisible()
  },
}

export const Appointments: Story = {
  parameters: describe(
    `The period controls of an agenda, on the [Left Center Right](?path=/story/patterns-collectiontoolbar--left-center-right) layout: today, the previous and next period and the current range in \`left\`, the day, week and month switch in \`center\`, and the creation action in \`right\`.`,
  ),
  render: () => <AppointmentsToolbar />,
  play: async ({ canvasElement }) => {
    const toolbar = toolbarIn(canvasElement, 'Controles da agenda')
    const today = appointmentToday()
    await expect(toolbar.getByRole('button', { name: 'Hoje' })).toBeVisible()
    await expect(
      toolbar.getByText(formatAppointmentPeriod(today, 'week')),
    ).toBeVisible()
    await expect(
      toolbar.getByRole('button', { name: 'Semana' }),
    ).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(toolbar.getByRole('button', { name: 'Dia' }))
    await expect(toolbar.getByRole('button', { name: 'Dia' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await expect(
      toolbar.getByText(formatAppointmentPeriod(today, 'day')),
    ).toBeVisible()
    await userEvent.click(toolbar.getByRole('button', { name: 'Semana' }))
    await expect(
      toolbar.getByRole('button', { name: 'Semana' }),
    ).toHaveAttribute('aria-pressed', 'true')
    await expect(
      toolbar.getByText(formatAppointmentPeriod(today, 'week')),
    ).toBeVisible()
    await expect(
      toolbar.getByRole('button', { name: 'Novo compromisso' }),
    ).toBeVisible()
  },
}

export const TaskViewMenus: Story = {
  parameters: describe(
    `A task list that shows each view menu on its own, on the [Heading And View Menus](?path=/story/patterns-collectiontoolbar--heading-and-view-menus) layout: the title in \`left\`; in \`right\` the search first, then the filter with one submenu per property (status, priority, assignee, each option with its icon) and its count, the list, board and timeline switch, the sort and the grouping menus, and the action last.`,
  ),
  render: () => <ViewMenusToolbar />,
  play: async ({ canvasElement }) => {
    const toolbar = toolbarIn(canvasElement, 'Controles das tarefas')
    await expect(
      toolbar.getByRole('searchbox', { name: 'Buscar tarefas' }),
    ).toBeVisible()
    await expect(
      toolbar.getByRole('button', { name: 'Lista' }),
    ).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(toolbar.getByRole('button', { name: 'Ordenar' }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Prioridade' }),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await userEvent.click(toolbar.getByRole('button', { name: 'Filtrar' }))
    const filters = within(await screen.findByRole('menu'))
    await userEvent.click(filters.getByRole('menuitem', { name: /Status/ }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Backlog' }),
    )
    await userEvent.keyboard('{Escape}')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await userEvent.click(toolbar.getByRole('button', { name: 'Filtrar' }))
    await expect(
      within(await screen.findByRole('menu')).getByRole('menuitem', {
        name: /Status.*Backlog/,
      }),
    ).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect(
      toolbar.getByRole('button', { name: 'Nova tarefa' }),
    ).toBeVisible()
  },
}

export const Anatomy: Story = {
  render: () => (
    <CollectionToolbar
      center={<Slot name="center" />}
      left={<Slot name="left" />}
      right={<Slot name="right" />}
    />
  ),
}

export const HeadingAnatomy: Story = {
  render: () => (
    <CollectionToolbar
      left={
        <CollectionToolbarHeading>
          <CollectionToolbarTitle>
            CollectionToolbarTitle
          </CollectionToolbarTitle>
          <CollectionToolbarDescription>
            CollectionToolbarDescription
          </CollectionToolbarDescription>
        </CollectionToolbarHeading>
      }
      right={<Slot name="right" />}
    />
  ),
}

const onAction = fn()

const expectMenuClosed = async () => {
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

const toolbarOf = (canvasElement: HTMLElement, name = 'Controles da coleção') =>
  within(canvasElement).getByRole('toolbar', { name })

const groupOf = (canvasElement: HTMLElement, name: string) => {
  const group = within(canvasElement)
    .getByRole('button', { name })
    .closest('[data-slot="toolbar-group"]')
  if (!(group instanceof HTMLElement))
    throw new Error(`The ${name} slot did not render.`)
  return group
}

export const SlotsStayOutOfTheDomInOrder: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LeftCenterRightSlots />,
  play: async ({ canvasElement }) => {
    const toolbar = toolbarOf(canvasElement)
    await expect(toolbar).not.toHaveAttribute('left')
    await expect(toolbar).not.toHaveAttribute('center')
    await expect(toolbar).not.toHaveAttribute('right')
    const [left, center, right] = Array.from(toolbar.children)
    await expect(left).toHaveTextContent(/^left$/)
    await expect(center).toHaveTextContent(/^center$/)
    await expect(right).toHaveTextContent(/^right$/)
  },
}

export const RightGoesToTheEndWithoutCenter: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <DefaultSlots />,
  play: async ({ canvasElement }) => {
    const groups = Array.from(toolbarOf(canvasElement).children)
    await expect(groups).toHaveLength(2)
    await expect(groups[1]).toHaveClass('ms-auto')
  },
}

export const CenterBetweenEqualWidthGroups: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <CenterAndRightSlots />,
  play: async ({ canvasElement }) => {
    const [spacer, center, right] = Array.from(
      toolbarOf(canvasElement).children,
    )
    await expect(spacer).toHaveAttribute('aria-hidden', 'true')
    await expect(spacer?.className).toBe('flex-1 basis-0')
    await expect(center).toHaveTextContent(/^center$/)
    await expect(center).toHaveClass('shrink-0')
    await expect(right).toHaveClass('flex-1', 'basis-0', 'justify-end')
  },
}

export const CenterSitsAtTheMidpoint: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CollectionToolbar
      center={<button type="button">Período</button>}
      left={
        <button className="w-60" type="button">
          Contexto
        </button>
      }
      right={<button type="button">Ações</button>}
    />
  ),
  play: async ({ canvasElement }) => {
    const toolbarRect = toolbarOf(canvasElement).getBoundingClientRect()
    const centerRect = groupOf(canvasElement, 'Período').getBoundingClientRect()
    await expect(
      Math.abs(
        centerRect.left +
          centerRect.width / 2 -
          (toolbarRect.left + toolbarRect.width / 2),
      ),
    ).toBeLessThan(1)
  },
}

export const PlainIsTheDefaultMode: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <DefaultSlots />,
  play: async ({ canvasElement }) => {
    const toolbar = toolbarOf(canvasElement)
    await expect(toolbar).toHaveAttribute('data-mode', 'plain')
    await expect(toolbar).toHaveClass('border-0', 'bg-transparent', 'p-0')
  },
}

export const DefaultModeKeepsTheFrame: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <DefaultSlots mode="default" />,
  play: async ({ canvasElement }) => {
    const toolbar = toolbarOf(canvasElement)
    await expect(toolbar).toHaveAttribute('data-mode', 'default')
    await expect(toolbar).not.toHaveClass('border-0')
    await expect(toolbar).not.toHaveClass('bg-transparent')
  },
}

export const GroupGathersItsControls: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CollectionToolbar
      left={
        <CollectionToolbarGroup aria-label="Atalhos de prazo">
          <ToolbarButton>Hoje</ToolbarButton>
          <ToolbarButton>Esta semana</ToolbarButton>
        </CollectionToolbarGroup>
      }
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('group', { name: 'Atalhos de prazo' })
    await expect(group).toHaveAttribute('data-slot', 'toolbar-group')
    await expect(within(group).getAllByRole('button')).toHaveLength(2)
    await expect(
      canvas
        .getByRole('button', { name: 'Hoje' })
        .closest('[role="group"][aria-label]'),
    ).toBe(group)
  },
}

export const ArrowKeysMoveFocusBetweenToolbarItems: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CollectionToolbar
      left={
        <>
          <ToolbarButton>Primeiro</ToolbarButton>
          <ToolbarButton>Segundo</ToolbarButton>
        </>
      }
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const first = canvas.getByRole('button', { name: 'Primeiro' })
    const second = canvas.getByRole('button', { name: 'Segundo' })
    await userEvent.tab()
    await expect(first).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(second).toHaveFocus()
    await expect(first).toHaveAttribute('tabindex', '-1')
  },
}

export const PresetsWithLabelCountAndMenu: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CollectionToolbar
      left={
        <PresetsMenu count={24} countLabel="24 tarefas" label="Minhas tarefas">
          <MenuItem>Todos os filtros</MenuItem>
        </PresetsMenu>
      }
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const savedViews = canvas.getByRole('button', { name: /Minhas tarefas/ })
    await expect(canvas.getByText('24')).toBeVisible()
    await expect(canvas.getByLabelText('24 tarefas')).toBeInTheDocument()
    await expect(savedViews).toHaveClass('hover:bg-accent')

    await userEvent.click(savedViews)
    const savedView = await screen.findByRole('menuitem', {
      name: 'Todos os filtros',
    })
    await expect(savedView).toBeVisible()
    await userEvent.click(savedView)
    await expectMenuClosed()
  },
}

export const PrimaryActionHasNoIcon: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CollectionToolbar
      right={<Action label="Nova tarefa" onClick={onAction} />}
    />
  ),
  play: async ({ canvasElement }) => {
    onAction.mockClear()
    const action = within(canvasElement).getByRole('button', {
      name: 'Nova tarefa',
    })
    await expect(action.querySelector('svg')).toBeNull()
    await userEvent.click(action)
    await expect(onAction).toHaveBeenCalledTimes(1)
  },
}

export const DisabledActionLooksDisabled: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CollectionToolbar
      right={<Action disabled label="Nova tarefa" onClick={onAction} />}
    />
  ),
  play: async ({ canvasElement }) => {
    onAction.mockClear()
    const action = within(canvasElement).getByRole('button', {
      name: 'Nova tarefa',
    })
    await expect(action).toHaveAttribute('aria-disabled', 'true')
    await expect(action).toHaveAttribute('data-disabled')
    await expect(getComputedStyle(action).opacity).toBe('0.64')
    await expect(getComputedStyle(action).pointerEvents).toBe('none')
    await userEvent.tab()
    await expect(action).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(onAction).not.toHaveBeenCalled()
  },
}

export const HeadingTitleIsAnH2AboveItsDescription: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedToolbar {...toolbarControlArgs} left="heading" right="none" />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const title = canvas.getByRole('heading', { level: 2, name: 'Tarefas' })
    await expect(title).toHaveAttribute('data-slot', 'collection-toolbar-title')
    const description = canvas.getByText(
      'Acompanhe e organize o trabalho da equipe.',
    )
    await expect(description.tagName).toBe('P')
    await expect(title.nextElementSibling).toBe(description)
  },
}

export const HeadingWithoutDescriptionRendersOnlyTheTitle: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedToolbar
      {...toolbarControlArgs}
      description=""
      left="heading"
      right="none"
    />
  ),
  play: async ({ canvasElement }) => {
    const heading = canvasElement.querySelector(
      '[data-slot="collection-toolbar-heading"]',
    )
    await expect(heading?.children).toHaveLength(1)
    await expect(
      heading?.querySelector('[data-slot="collection-toolbar-description"]'),
    ).toBeNull()
  },
}
