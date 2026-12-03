import type { Meta, StoryObj } from '@storybook/react-vite'
import { Agenda, agendaWindow } from '@tc96/ui/blocks/data/agenda'
import { fn } from 'storybook/test'
import {
  agendaAnchor,
  agendaNow,
  agendaTimeZone,
  entries,
  entriesBetween,
  owners,
} from './fixtures/agenda.ts'

const { from, to } = agendaWindow(agendaAnchor, 'week', agendaTimeZone)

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
  component: Agenda,
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Agenda',
} satisfies Meta<typeof Agenda>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Agenda',
}
