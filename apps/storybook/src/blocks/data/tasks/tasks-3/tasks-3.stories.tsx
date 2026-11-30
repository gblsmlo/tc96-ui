import type { Meta, StoryObj } from '@storybook/react-vite'
import { tasksModes } from '@tc96/ui/blocks/data/tasks/tasks-3'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import {
  expectCardMove,
  expectCardPriorityChange,
  expectColumnsSectionLabel,
  expectEveryTasksLayout,
  expectRowPriorityChange,
  type TasksStoryCallbacks,
} from '../tasks-story.ts'
import {
  type Tasks3Controls,
  tasks3ControlArgs,
  tasks3ControlArgTypes,
} from './tasks-3-controls.ts'
import { ComposedTasks1 } from './tasks-3-layouts.tsx'

const meta = {
  args: tasks3ControlArgs,
  argTypes: tasks3ControlArgTypes,
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  render: (args) => <ComposedTasks1 {...args} />,
  tags: ['!autodocs'],
  title: 'Blocks/Data/Tasks/Tasks3',
} satisfies Meta<Tasks3Controls>

export default meta

type Story = StoryObj<Tasks3Controls>

type CallbackStory = StoryObj<Tasks3Controls & TasksStoryCallbacks>

export const Tasks3: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const [trigger] = await canvas.findAllByRole('button', {
      name: /Alterar status/,
    })
    await userEvent.click(trigger)
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Concluído' }),
    )
    await expect(
      (await canvas.findAllByRole('button', { name: /Alterar status/ }))[0],
    ).toHaveAccessibleName('Status: Concluído. Alterar status')
  },
}

export const OnlyChosenSorts: Story = {
  args: { sorts: ['due', 'title'] },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Visualização' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: /Ordenação/ }),
    )
    await expect(
      await screen.findByRole('menuitemradio', { name: 'Prazo' }),
    ).toBeVisible()
    await expect(
      screen.getByRole('menuitemradio', { name: 'Título' }),
    ).toBeVisible()
    for (const name of ['Prioridade', 'Projeto', 'Atualização'])
      await expect(
        screen.queryByRole('menuitemradio', { name }),
      ).not.toBeInTheDocument()
  },
}

export const EveryLayout: Story = {
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    await expectEveryTasksLayout(canvasElement, tasksModes)
  },
}

export const ColumnsSectionLabel: Story = {
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    await expectColumnsSectionLabel(canvasElement)
  },
}

export const PriorityInRow: CallbackStory = {
  args: { mode: 'list', onPriorityChange: fn() },
  tags: ['!dev'],
  play: async ({ args, canvasElement }) => {
    await expectRowPriorityChange(canvasElement, args.onPriorityChange)
  },
}

export const PriorityInCard: CallbackStory = {
  args: { mode: 'kanban', onPriorityChange: fn() },
  tags: ['!dev'],
  play: async ({ args, canvasElement }) => {
    await expectCardPriorityChange(canvasElement, args.onPriorityChange)
  },
}

export const MoveCardByStatus: CallbackStory = {
  args: { groupBy: 'status', mode: 'kanban', onStatusChange: fn() },
  tags: ['!dev'],
  play: async ({ args, canvasElement }) => {
    await expectCardMove(canvasElement, {
      from: 'A fazer',
      onChange: args.onStatusChange,
      to: 'Em andamento',
      value: 'in-progress',
    })
  },
}

export const MoveCardByPriority: CallbackStory = {
  args: { groupBy: 'priority', mode: 'kanban', onPriorityChange: fn() },
  tags: ['!dev'],
  play: async ({ args, canvasElement }) => {
    await expectCardMove(canvasElement, {
      from: 'Urgente',
      onChange: args.onPriorityChange,
      to: 'Alta',
      value: 'high',
    })
  },
}

export const GroupedStatusLeavesRow: Story = {
  args: { groupBy: 'status', mode: 'list' },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelectorAll('[data-slot="tasks-row"]').length,
      ).toBeGreaterThan(0),
    )
    await expect(
      canvasElement.querySelector(
        '[data-slot="tasks-row"] [data-slot="tasks-status"]',
      ),
    ).toBeNull()
  },
}

export const GroupedPriorityLeavesRow: Story = {
  args: { groupBy: 'priority', mode: 'list' },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelectorAll('[data-slot="tasks-row"]').length,
      ).toBeGreaterThan(0),
    )
    await expect(
      canvasElement.querySelector(
        '[data-slot="tasks-row"] [data-slot="tasks-status"]',
      ),
    ).not.toBeNull()
    await expect(
      within(canvasElement).queryByRole('combobox', { name: /^Prioridade:/ }),
    ).toBeNull()
  },
}

export const FilterAllOption: Story = {
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      await canvas.findByRole('button', { name: /^Visualização/ }),
    )
    const status = await screen.findByRole('menuitem', { name: /^Status/ })
    await expect(status).toHaveTextContent('StatusTodos')
    await userEvent.click(status)
    const all = await screen.findByRole('menuitemradio', { name: 'Todos' })
    await expect(all).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(
      screen.getByRole('menuitemradio', { name: 'Concluído' }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole('menuitem', { name: /^Status/ }),
      ).toHaveTextContent('StatusConcluído'),
    )
    await expect(
      screen.getByRole('menuitemradio', { name: 'Todos' }),
    ).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Todos' }))
    await waitFor(() =>
      expect(
        screen.getByRole('menuitem', { name: /^Status/ }),
      ).toHaveTextContent('StatusTodos'),
    )
  },
}
