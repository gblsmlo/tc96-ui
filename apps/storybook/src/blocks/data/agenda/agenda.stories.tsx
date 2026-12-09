import type { Meta, StoryObj } from '@storybook/react-vite'
import { Agenda, agendaWindow } from '@tc96/ui/blocks/data/agenda'
import { expect, fn, within } from 'storybook/test'
import { mountsOnce } from '../../../test-utils/mounts-once.tsx'
import {
  expectNoReloadingAnnouncement,
  expectRecordsStayWhileReloading,
  reloadingA11y,
} from '../../../test-utils/reloading.ts'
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

export const DeadlinesHaveNoDragHandle: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      await canvas.findByRole('button', {
        name: 'Mover Atualizar planilha de custos',
      }),
    ).toBeInTheDocument()
    await expect(
      canvas.queryByRole('button', {
        name: 'Mover Pagar fatura do fornecedor de TI',
      }),
    ).toBeNull()
    await expect(
      canvas.queryByRole('button', {
        name: 'Mover Entrega da declaração anual',
      }),
    ).toBeNull()
  },
}

const [firstEntry] = entriesBetween(entries, from, to)

export const ReloadingList: Story = {
  parameters: { a11y: reloadingA11y },
  args: { mode: 'list', pending: true },
  play: async ({ canvasElement }) => {
    await expectRecordsStayWhileReloading(
      canvasElement,
      firstEntry.title,
      'Carregando compromissos',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const CalendarIgnoresReloading: Story = {
  args: { pending: true },
  play: async ({ canvasElement }) => {
    const region = canvasElement.querySelector(
      '[data-slot="collection-layout-reloading"]',
    )
    await expect(region).not.toHaveAttribute('aria-busy')
    await expect(region).not.toHaveClass('opacity-60')
    await expectNoReloadingAnnouncement(canvasElement)
  },
  tags: ['!dev', '!autodocs'],
}

export const MountsOnceInCalendar: Story = {
  args: { mode: 'calendar' },
  ...mountsOnce(
    { pending: true, entries: [] },
    {
      footer: false,
      mode: 'calendar',
      recordText: firstEntry.title,
    },
  ),
}

export const MountsOnceInList: Story = {
  args: { mode: 'list' },
  ...mountsOnce(
    { pending: true, entries: [] },
    {
      footer: false,
      mode: 'list',
      recordText: firstEntry.title,
    },
  ),
}

export const MountsOnceInTable: Story = {
  args: { mode: 'table' },
  ...mountsOnce(
    { pending: true, entries: [] },
    {
      footer: false,
      mode: 'table',
      recordText: firstEntry.title,
    },
  ),
}
