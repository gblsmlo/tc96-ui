import type { DateRange } from '@daypicker/react'
import { ptBR } from '@daypicker/react/locale'
import { DateRangeProperty } from '@tc96/patterns'
import {
  expect,
  fn,
  mocked,
  screen,
  userEvent,
  waitFor,
  within,
} from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { ptBRPropertyLabels } from '../../properties-labels'
import { DateRangeCanvas } from './date-range-fixtures'

const march = new Date(2026, 2, 2)
const april = new Date(2026, 3, 15)

const meta = preview.meta({
  args: {
    ariaLabel: 'Período',
    labels: ptBRPropertyLabels.dateRange,
    locale: 'en-US',
    onValueChange: fn((_value: DateRange | undefined) => {}),
    value: { from: march, to: april },
  },
  component: DateRangeProperty,
  decorators: [DateRangeCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Properties/DateRangeProperty/Behaviors',
})

const openCalendar = async (canvasElement: HTMLElement, name: string) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: `Período: ${name}` }),
  )
  return screen.findAllByRole('grid')
}

const calendarClosed = () =>
  waitFor(() => expect(screen.queryAllByRole('grid')).toHaveLength(0))

const closeCalendar = async () => {
  await userEvent.keyboard('{Escape}')
  await calendarClosed()
}

const pickDayEleven = async () => {
  const button = screen
    .getAllByRole('gridcell')
    .find((cell) => cell.textContent === '11')
    ?.querySelector('button')
  if (!button) throw new Error('The calendar did not render day 11.')
  await userEvent.click(button)
}

export const CalendarOpensOnTheTwoMonths = meta.story({
  play: async ({ canvasElement }) => {
    await expect(
      await openCalendar(canvasElement, 'Mar 2 – Apr 15'),
    ).toHaveLength(2)

    await expect(screen.getByText('March 2026')).toBeInTheDocument()
    await expect(screen.getByText('April 2026')).toBeInTheDocument()
    await closeCalendar()
  },
})

export const PickingTheEndCompletesThePeriod = meta.story({
  args: { value: { from: march, to: undefined } },
  play: async ({ args, canvasElement }) => {
    await openCalendar(canvasElement, 'A partir de Mar 2')
    await pickDayEleven()

    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(mocked(args.onValueChange)?.mock.lastCall?.[0]).toEqual({
      from: march,
      to: new Date(2026, 2, 11),
    })
    await closeCalendar()
  },
})

export const FirstDayKeepsTheCalendarOpen = meta.story({
  args: { value: undefined },
  play: async ({ args, canvasElement }) => {
    await openCalendar(canvasElement, 'Sem período')
    await pickDayEleven()

    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(screen.getAllByRole('grid')).toHaveLength(2)
    await closeCalendar()
  },
})

export const ClearReportsUndefinedAndCloses = meta.story({
  play: async ({ args, canvasElement }) => {
    await openCalendar(canvasElement, 'Mar 2 – Apr 15')
    await userEvent.click(
      screen.getByRole('button', { name: 'Limpar período' }),
    )
    await calendarClosed()

    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenCalledWith(undefined)
  },
})

export const RequiredPeriodHasNoClearButton = meta.story({
  args: { allowClear: false },
  play: async ({ canvasElement }) => {
    await openCalendar(canvasElement, 'Mar 2 – Apr 15')

    await expect(
      screen.queryByRole('button', { name: 'Limpar período' }),
    ).toBeNull()
    await closeCalendar()
  },
})

export const CalendarLocaleTranslatesBothGrids = meta.story({
  args: { calendarLocale: ptBR },
  play: async ({ canvasElement }) => {
    const grids = await openCalendar(canvasElement, 'Mar 2 – Apr 15')

    await expect(screen.getByText('março 2026')).toBeInTheDocument()
    await expect(screen.getByText('abril 2026')).toBeInTheDocument()
    for (const grid of grids) {
      await expect(within(grid).getByText('seg')).toBeInTheDocument()
    }
    await closeCalendar()
  },
})

export const DropdownPlacementAlignsTheCalendar = meta.story({
  args: { dropdownPlacement: { align: 'start' } },
  play: async ({ canvasElement }) => {
    const [grid] = await openCalendar(canvasElement, 'Mar 2 – Apr 15')

    await expect(
      grid?.closest('[data-slot="popover-positioner"]'),
    ).toHaveAttribute('data-align', 'start')
    await closeCalendar()
  },
})
