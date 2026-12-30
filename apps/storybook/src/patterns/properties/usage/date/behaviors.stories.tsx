import { ptBR } from '@daypicker/react/locale'
import { DateProperty } from '@tc96/patterns'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { ptBRPropertyLabels } from '../../properties-labels'
import { DateCanvas } from './date-fixtures'
import { StatefulDate } from './date-harness'

const VALUE = '2026-06-19T12:00:00.000Z'
const FULL_DATE = '13 de novembro de 2026 às 14:07'

const meta = preview.meta({
  args: {
    ariaLabel: 'Prazo',
    labels: ptBRPropertyLabels.date,
    locale: 'en-US',
    onValueChange: fn(),
    timeZone: 'UTC',
    value: VALUE,
  },
  component: DateProperty,
  decorators: [DateCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Properties/DateProperty/Behaviors',
})

const relativeDate = {
  displayLabel: 'há 53 minutos',
  locale: 'pt-BR',
  timeZone: 'America/Sao_Paulo',
  tooltip: true,
  value: '2026-11-13T17:07:00.000Z',
}

const openCalendar = async (
  canvasElement: HTMLElement,
  name: string | RegExp = 'Prazo: Jun 19',
) => {
  await userEvent.click(within(canvasElement).getByRole('button', { name }))
  return screen.findByRole('grid')
}

const calendarClosed = () =>
  waitFor(() => expect(screen.queryByRole('grid')).toBeNull())

const closeCalendar = async () => {
  await userEvent.keyboard('{Escape}')
  await calendarClosed()
}

const pickDay = async (grid: HTMLElement, day: string) => {
  const button = within(grid)
    .getAllByRole('gridcell')
    .find((cell) => cell.textContent === day)
    ?.querySelector('button')
  if (!button) throw new Error(`The calendar did not render day ${day}.`)
  await userEvent.click(button)
}

const tooltipText = () =>
  document.querySelector('[data-slot="tooltip-popup"]')?.textContent

export const TriggerOpensItsNamedCalendar = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const trigger = canvas.getByRole('button', { name: 'Prazo: Jun 19' })
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')

    const grid = await openCalendar(canvasElement)
    await expect(
      screen.getByRole('dialog', { name: 'Prazo' }),
    ).toContainElement(grid)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')

    await closeCalendar()
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  },
})

export const PickingADayReportsNoonUtcAndShowsIt = meta.story({
  render: ({ onValueChange, ...args }) => (
    <StatefulDate {...args} onPick={onValueChange} />
  ),
  play: async ({ args, canvas, canvasElement }) => {
    await pickDay(await openCalendar(canvasElement), '20')
    await calendarClosed()

    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenCalledWith(
      '2026-06-20T12:00:00.000Z',
    )
    await expect(
      canvas.getByRole('button', { name: 'Prazo: Jun 20' }),
    ).toBeVisible()
  },
})

export const ActionReportsTheSerializedDayInstead = meta.story({
  args: { action: fn(), serializeDate: (date: Date) => date.toISOString() },
  play: async ({ args, canvasElement }) => {
    await pickDay(await openCalendar(canvasElement), '20')
    await calendarClosed()

    await expect(args.action).toHaveBeenCalledOnce()
    await expect(args.action).toHaveBeenCalledWith(
      new Date(2026, 5, 20).toISOString(),
      expect.objectContaining({ previousValue: VALUE }),
    )
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
})

export const PickingTheCurrentDayReportsNothing = meta.story({
  play: async ({ args, canvasElement }) => {
    await pickDay(await openCalendar(canvasElement), '19')

    await expect(args.onValueChange).not.toHaveBeenCalled()
    await closeCalendar()
  },
})

export const ClearReportsNullAndCloses = meta.story({
  play: async ({ args, canvasElement }) => {
    await openCalendar(canvasElement)
    await userEvent.click(screen.getByRole('button', { name: 'Limpar data' }))
    await calendarClosed()

    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenCalledWith(null)
  },
})

export const RequiredDateHasNoClearButton = meta.story({
  args: { allowClear: false },
  play: async ({ canvasElement }) => {
    await openCalendar(canvasElement)

    await expect(
      screen.queryByRole('button', { name: 'Limpar data' }),
    ).toBeNull()
    await closeCalendar()
  },
})

export const CalendarLocaleTranslatesTheGrid = meta.story({
  args: { calendarLocale: ptBR, locale: 'pt-BR' },
  play: async ({ canvasElement }) => {
    const grid = await openCalendar(canvasElement, /^Prazo: /)

    await expect(screen.getByText('junho 2026')).toBeInTheDocument()
    await expect(within(grid).getByText('seg')).toBeInTheDocument()
    await closeCalendar()
  },
})

export const FocusShowsTheFullDate = meta.story({
  args: { ...relativeDate, readOnly: true },
  play: async ({ canvas }) => {
    const value = canvas.getByRole('img', { name: 'Prazo: há 53 minutos' })
    await userEvent.tab()

    await expect(value).toHaveFocus()
    await waitFor(() => expect(tooltipText()).toBe(FULL_DATE))
    await expect(value).toHaveAccessibleDescription(FULL_DATE)

    await userEvent.tab()
    await waitFor(() => expect(tooltipText()).toBeUndefined())
  },
})

export const HoverShowsTheFullDateOverTheTrigger = meta.story({
  args: relativeDate,
  play: async ({ canvas, canvasElement }) => {
    const trigger = canvas.getByRole('button', { name: 'Prazo: há 53 minutos' })
    await userEvent.hover(trigger)
    await waitFor(() => expect(tooltipText()).toBe(FULL_DATE))

    await expect(
      await openCalendar(canvasElement, /^Prazo: /),
    ).toBeInTheDocument()
    await closeCalendar()
    await userEvent.unhover(trigger)
    await waitFor(() => expect(tooltipText()).toBeUndefined())
  },
})
