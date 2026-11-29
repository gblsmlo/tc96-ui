import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupActivity3 as RecordGroupActivity3Block } from '@tc96/ui/blocks/application/record-group/activity/record-group-activity-3'
import { expect, fn, screen, userEvent, within } from 'storybook/test'
import {
  agendaAddItems,
  agendaEntries,
  agendaFilters,
  agendaKindOf,
  agendaLabels,
  agendaSortOptions,
  compareAgenda,
} from '../../fixtures/agenda-entries.tsx'
import {
  type ShellControls,
  shellArgs,
  shellArgTypes,
  shellDecorators,
  shellProps,
  useStoryFilter,
} from '../../fixtures/shell.tsx'

interface AgendaControls extends ShellControls {
  onEntryAction: (entryId: string, actionId: string) => void
  onOpen: (entryId: string) => void
  onToggle: (entryId: string, done: boolean) => void
}

function Agenda({
  onEntryAction,
  onOpen,
  onToggle,
  ...controls
}: Readonly<AgendaControls>) {
  const { filter, rows } = useStoryFilter({
    compare: compareAgenda,
    fieldOf: agendaKindOf,
    filters: agendaFilters,
    rows: controls.empty || controls.loading ? [] : agendaEntries,
    sortOptions: agendaSortOptions,
  })

  return (
    <RecordGroupActivity3Block
      addItems={agendaAddItems}
      entries={rows}
      labels={agendaLabels}
      onEntryAction={onEntryAction}
      onOpen={onOpen}
      onToggle={onToggle}
      {...shellProps(controls, filter)}
    />
  )
}

const meta = {
  args: {
    ...shellArgs,
    onEntryAction: fn(),
    onOpen: fn(),
    onToggle: fn(),
  },
  argTypes: {
    ...shellArgTypes,
    onEntryAction: { table: { disable: true } },
    onOpen: { table: { disable: true } },
    onToggle: { table: { disable: true } },
  },
  component: Agenda,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/Activity/RecordGroupActivity3',
} satisfies Meta<typeof Agenda>

export default meta

type Story = StoryObj<typeof meta>

export const RecordGroupActivity3: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The agenda of a record: tasks, deadlines and appointments in one list. A task leads with a checkbox that reports `onToggle(id, done)`, a deadline and an appointment with a 24px `IconFrame` (a flag in the danger tone, a calendar in the info tone); the title is a button that calls `onOpen(id)`, the date is muted and takes the danger tone with `data-overdue` when the entry is overdue, and each row has the three-dots menu with its own `actions`. The add action opens a menu of the types in `addItems`, and `onAdd` receives the chosen id. The block filters and sorts nothing: the story keeps the filter state and passes the visible entries.',
      },
    },
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('region', { name: /^Agenda/ })

    await expect(group).toHaveAccessibleName('Agenda 4')

    const actions = Array.from(
      group.querySelectorAll(
        '[data-slot="record-group-actions"] > [data-slot]',
      ),
    )
    await expect(
      actions.slice(0, 2).map((action) => action.getAttribute('data-slot')),
    ).toEqual(['record-group-view-all', 'record-group-filter-trigger'])
    await expect(actions).toHaveLength(3)
    await expect(actions[2]).toHaveAttribute('aria-label', 'Adicionar à agenda')

    await expect(group.querySelectorAll('[data-overdue]')).toHaveLength(1)

    await userEvent.click(
      canvas.getByRole('checkbox', { name: 'Revisar minuta do contrato' }),
    )
    await expect(args.onToggle).toHaveBeenCalledWith('review', true)

    await userEvent.click(
      canvas.getByRole('button', { name: 'Prazo para contestação' }),
    )
    await expect(args.onOpen).toHaveBeenCalledWith('response')

    await userEvent.click(
      canvas.getByRole('button', { name: 'Adicionar à agenda' }),
    )
    const items = await screen.findAllByRole('menuitem')
    await expect(items.map((item) => item.textContent)).toEqual([
      'Nova tarefa',
      'Novo prazo',
      'Novo compromisso',
    ])
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Nova tarefa' }),
    )
    await expect(args.onAdd).toHaveBeenCalledWith('task')
  },
}
