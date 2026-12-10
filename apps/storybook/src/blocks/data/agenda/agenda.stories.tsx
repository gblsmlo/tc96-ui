import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Agenda,
  type AgendaPeriod,
  agendaWindow,
} from '@tc96/ui/blocks/data/agenda'
import { useState } from 'react'
import { expect, fn, userEvent, within } from 'storybook/test'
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
  decorators: [
    (Story) => (
      <div className="flex h-[40rem] flex-col">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Agenda',
} satisfies Meta<typeof Agenda>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Agenda',
  render: function Render(args) {
    const [period, setPeriod] = useState<AgendaPeriod>('week')
    const [anchor, setAnchor] = useState(agendaAnchor)
    const range = agendaWindow(anchor, period, agendaTimeZone)
    return (
      <Agenda
        {...args}
        anchor={anchor}
        entries={entriesBetween(entries, range.from, range.to)}
        onAnchorChange={setAnchor}
        onPeriodChange={setPeriod}
        period={period}
      />
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const pressed = (name: string) =>
      expect(canvas.getByRole('button', { name })).toHaveAttribute(
        'aria-pressed',
        'true',
      )

    const title = () => canvasElement.querySelector('[aria-live="polite"]')

    await pressed('Semana')

    await userEvent.click(canvas.getByRole('button', { name: 'Dia' }))
    await pressed('Dia')
    await expect(title()).toHaveTextContent('25 de nov.')
    await userEvent.click(
      canvas.getByRole('button', { name: 'Próximo período' }),
    )
    await expect(title()).toHaveTextContent('26 de nov.')
    await userEvent.click(canvas.getByRole('button', { name: 'Hoje' }))
    await expect(title()).toHaveTextContent('25 de nov.')

    await userEvent.click(canvas.getByRole('button', { name: 'Mês' }))
    await pressed('Mês')
    await expect(title()).toHaveTextContent(/novembro/i)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Próximo período' }),
    )
    await expect(title()).toHaveTextContent(/dezembro/i)
    await userEvent.click(
      canvas.getByRole('button', { name: 'Período anterior' }),
    )

    await userEvent.click(canvas.getByRole('button', { name: 'Semana' }))
    await pressed('Semana')
    await userEvent.click(canvas.getByRole('button', { name: 'Hoje' }))
    await expect(canvasElement.querySelector('[data-today]')).not.toBeNull()
    await expect(
      canvasElement.querySelector('[data-slot="calendar-now-line"]'),
    ).not.toBeNull()
  },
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
