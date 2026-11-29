import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  RecordGroup1 as RecordGroup1Block,
  type RecordGroup1Value,
  type RecordGroup1Variant,
} from '@tc96/ui/blocks/application/record-group/record-group-1'
import { useState } from 'react'
import { expect, within } from 'storybook/test'
import { agendaLabels, taskSchedule } from '../fixtures/agenda.ts'

function AgendaGroup({
  collapsible,
  leading,
  variant,
}: Readonly<{
  collapsible: boolean
  leading: boolean
  variant: RecordGroup1Variant
}>) {
  const [value, setValue] = useState<RecordGroup1Value>(taskSchedule)

  return (
    <RecordGroup1Block
      collapsible={collapsible}
      labels={agendaLabels}
      leading={leading}
      locale="pt-BR"
      onValueChange={(changes) =>
        setValue((current) => ({ ...current, ...changes }))
      }
      today={new Date(2026, 10, 20)}
      value={value}
      variant={variant}
    />
  )
}

const meta = {
  args: { collapsible: false, leading: false, variant: 'plain' },
  argTypes: {
    collapsible: { control: 'boolean' },
    leading: { control: 'boolean' },
    variant: {
      control: 'inline-radio',
      options: ['plain', 'card', 'inset'],
    },
  },
  component: AgendaGroup,
  decorators: [
    (Story) => (
      <div className="w-105 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/RecordGroup1',
} satisfies Meta<typeof AgendaGroup>

export default meta

type Story = StoryObj<typeof meta>

export const RecordGroup1: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The schedule of a record in a group that never collapses: Início (day and time range), Vencimento, Repetição and Lembretes, each with its icon as the row leading. The schedule and the due date come in as `value` and every change leaves through `onValueChange` as a partial; Repetição and Lembretes edit `value.schedule.frequency` (a select) and `value.schedule.reminders` (a multiple choice that shows its count), and stay disabled until the schedule has a start. The group is `plain`, non-collapsible and without leading icons by default; the `variant`, `collapsible` and `leading` controls change each.',
      },
    },
  },
  play: async ({ canvasElement }) => {
    const agenda = within(
      within(canvasElement).getByRole('region', { name: 'Agenda' }),
    )

    await expect(
      within(canvasElement).queryByRole('button', { name: 'Agenda' }),
    ).toBeNull()
    for (const name of ['Início', 'Vencimento', 'Repetição', 'Lembretes']) {
      await expect(agenda.getByText(name)).toBeVisible()
    }
    await expect(agenda.getByText('Não repete')).toBeVisible()
    await expect(agenda.getByText('2 lembretes')).toBeVisible()
    await expect(
      canvasElement.querySelector('[data-slot="record-group"]'),
    ).toHaveAttribute('data-variant', 'plain')
    await expect(
      canvasElement.querySelectorAll(
        '[data-slot="record-group-row-label"] svg',
      ),
    ).toHaveLength(0)
  },
}
