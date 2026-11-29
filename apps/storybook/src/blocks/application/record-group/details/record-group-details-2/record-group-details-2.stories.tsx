import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordGroupDetails2 as RecordGroupDetails2Block,
  type RecordGroupDetails2Value,
} from '@tc96/ui/blocks/application/record-group/details/record-group-details-2'
import { useState } from 'react'
import { expect, within } from 'storybook/test'
import { agendaLabels, taskSchedule } from '../../fixtures/agenda.ts'
import {
  type ShellControls,
  shellArgs,
  shellArgTypes,
  shellDecorators,
  shellProps,
} from '../../fixtures/shell.tsx'

type AgendaControls = ShellControls & { collapsible: boolean; leading: boolean }

function Agenda({
  collapsible,
  leading,
  ...controls
}: Readonly<AgendaControls>) {
  const [value, setValue] = useState<RecordGroupDetails2Value>(taskSchedule)

  return (
    <RecordGroupDetails2Block
      labels={agendaLabels}
      locale="pt-BR"
      onValueChange={(changes) =>
        setValue((current) => ({ ...current, ...changes }))
      }
      today={new Date(2026, 10, 20)}
      value={value}
      {...shellProps(controls, undefined)}
      collapsible={collapsible}
      leading={leading}
    />
  )
}

const meta = {
  args: {
    ...shellArgs,
    add: false,
    collapsible: false,
    filter: false,
    leading: false,
    viewAll: false,
  },
  argTypes: {
    ...shellArgTypes,
    collapsible: {
      control: 'boolean',
      description: 'Lets the user fold the group.',
    },
    empty: { table: { disable: true } },
    filter: { table: { disable: true } },
    leading: {
      control: 'boolean',
      description: 'Shows the icon of each row as its leading.',
    },
  },
  component: Agenda,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/Details/RecordGroupDetails2',
} satisfies Meta<typeof Agenda>

export default meta

type Story = StoryObj<typeof meta>

export const RecordGroupDetails2: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The schedule of a record in a property group that never folds and has no count: Início (day and time range), Vencimento, Repetição and Lembretes. The schedule and the due date come in as `value` and every change leaves through `onValueChange` as a partial; Repetição and Lembretes edit `value.schedule.frequency` (a select) and `value.schedule.reminders` (a multiple choice that shows its count), and stay disabled until the schedule has a start. The header actions are off here and each comes back with its prop; the `collapsible` and `leading` props, off by default, fold the group and show the icon of each row, and the controls also switch the variant and the loading and error states.',
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('region', { name: 'Agenda' })
    const agenda = within(group)

    await expect(canvas.queryByRole('button', { name: 'Agenda' })).toBeNull()
    for (const name of ['Início', 'Vencimento', 'Repetição', 'Lembretes']) {
      await expect(agenda.getByText(name)).toBeVisible()
    }
    await expect(agenda.getByText('Não repete')).toBeVisible()
    await expect(agenda.getByText('2 lembretes')).toBeVisible()
    await expect(group).toHaveAttribute('data-variant', 'plain')
    await expect(
      group.querySelectorAll('[data-slot="record-group-row-label"] svg'),
    ).toHaveLength(0)
    await expect(
      group.querySelector('[data-slot="record-group-count"]'),
    ).toBeNull()
  },
}
