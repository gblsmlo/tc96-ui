import type { Meta, StoryObj } from '@storybook/react-vite'
import { Agenda1, agenda1Window } from '@tc96/ui/blocks/data/agenda/agenda-1'
import { fn } from 'storybook/test'
import {
  agendaAnchor,
  agendaNow,
  agendaTimeZone,
  entries,
  entriesBetween,
  owners,
} from '../fixtures/agenda-1.ts'

const { from, to } = agenda1Window(agendaAnchor, 'week', agendaTimeZone)

const meta = {
  args: {
    anchor: agendaAnchor,
    entries: entriesBetween(entries, from, to),
    mode: 'calendar',
    now: agendaNow,
    onAnchorChange: fn(),
    onCancel: fn(),
    onCreate: fn(),
    onKindFilterChange: fn(),
    onModeChange: fn(),
    onOpen: fn(),
    onOwnerFilterChange: fn(),
    onPeriodChange: fn(),
    onReschedule: fn(() => true),
    owners,
    period: 'week',
    timeZone: agendaTimeZone,
  },
  component: Agenda1,
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Agenda/Agenda1',
} satisfies Meta<typeof Agenda1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Agenda1',
}
