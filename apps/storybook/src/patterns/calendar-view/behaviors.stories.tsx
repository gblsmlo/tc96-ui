import { CalendarView } from '@tc96/patterns'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import {
  blockSample,
  CalendarCanvas,
  firstSample,
  overflowDayLabel,
  sundayColumnLabel,
} from './calendar-view-fixtures'
import {
  type CalendarStoryArgs,
  ComposedCalendar,
  calendarArgs,
  RefusedMoveCalendar,
  releaseRefusedMove,
} from './calendar-view-harness'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'

const meta = preview.type<{ args: CalendarStoryArgs }>().meta({
  args: {
    ...calendarArgs,
    onDaySelect: fn(),
    onOpen: fn(),
    onRecordReschedule: fn(),
    onSlotSelect: fn(),
  },
  component: metaComponent<CalendarStoryArgs>(CalendarView),
  decorators: [CalendarCanvas],
  render: (args) => <ComposedCalendar {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/CalendarView/Behaviors',
})

const itemOf = (trigger: HTMLElement) => {
  const item = trigger.closest('article')
  if (!item) throw new Error('The open trigger is outside the item.')
  return item
}

const centerOf = (element: Element) => {
  const box = element.getBoundingClientRect()
  return element.ownerDocument.elementFromPoint(
    box.left + box.width / 2,
    box.top + box.height / 2,
  )
}

export const OpensTheItemFromTheTitle = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const open = canvas.getByRole('button', {
      name: `Abrir ${firstSample.title}`,
    })
    const title = canvas.getByText(firstSample.title)
    const hit = centerOf(title)
    await expect(hit).toBe(open)
    await userEvent.click(hit as Element)
    await expect(args.onOpen).toHaveBeenCalledOnce()
    await expect(args.onOpen).toHaveBeenLastCalledWith(
      expect.objectContaining({ id: firstSample.id }),
    )
  },
})

export const TabMovesFromTheHandleToTheOpenTrigger = meta.story({
  play: async ({ canvas, userEvent }) => {
    const open = canvas.getByRole('button', {
      name: `Abrir ${firstSample.title}`,
    })
    canvas.getByRole('button', { name: `Mover ${firstSample.title}` }).focus()
    await userEvent.tab()
    await expect(open).toHaveFocus()
  },
})

export const OpensTheItemOnEnter = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const open = canvas.getByRole('button', {
      name: `Abrir ${firstSample.title}`,
    })
    open.focus()
    await expect(open).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onOpen).toHaveBeenCalledOnce()
    await expect(args.onOpen).toHaveBeenLastCalledWith(
      expect.objectContaining({ id: firstSample.id }),
    )
  },
})

export const BlockTimeOpensTheItem = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const open = canvas.getByRole('button', {
      name: `Abrir ${blockSample.title}`,
    })
    const time = itemOf(open).querySelector('time')
    if (!time) throw new Error('The block item has no time.')
    const hit = centerOf(time)
    await expect(hit).toBe(open)
    await userEvent.click(hit as Element)
    await expect(args.onOpen).toHaveBeenCalledOnce()
    await expect(args.onOpen).toHaveBeenLastCalledWith(
      expect.objectContaining({ id: blockSample.id }),
    )
  },
})

export const SelectsTheClickedSlot = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const column = canvas.getByRole('region', { name: sundayColumnLabel })
    const surface = column.querySelector('[data-calendar-date]')
    if (!(surface instanceof HTMLElement)) {
      throw new Error('The Sunday column has no time surface.')
    }
    const box = surface.getBoundingClientRect()
    const coords = {
      clientX: box.left + box.width / 2,
      clientY: box.top + (box.height * (10 * 60 + 37)) / 1440,
    }

    await userEvent.pointer([
      { coords, keys: '[MouseLeft>]', target: surface },
      { coords, keys: '[/MouseLeft]', target: surface },
    ])
    await expect(args.onSlotSelect).toHaveBeenCalledOnce()
    await expect(args.onSlotSelect).toHaveBeenLastCalledWith({
      day: { day: 11, month: 10, year: 2026 },
      endMinutes: 10 * 60 + 45,
      startMinutes: 10 * 60 + 30,
    })
  },
})

export const LoadingIgnoresSlotClicks = meta.story({
  args: { loading: true },
  play: async ({ args, canvas, userEvent }) => {
    const column = canvas.getByRole('region', { name: sundayColumnLabel })
    const surface = column.querySelector('[data-calendar-date]')
    if (!(surface instanceof HTMLElement)) {
      throw new Error('The Sunday column has no time surface.')
    }
    const box = surface.getBoundingClientRect()
    await userEvent.pointer([
      {
        coords: {
          clientX: box.left + box.width / 2,
          clientY: box.top + (box.height * (10 * 60 + 37)) / 1440,
        },
        keys: '[MouseLeft>]',
        target: surface,
      },
      {
        coords: {
          clientX: box.left + box.width / 2,
          clientY: box.top + (box.height * (10 * 60 + 37)) / 1440,
        },
        keys: '[/MouseLeft]',
        target: surface,
      },
    ])
    await expect(args.onSlotSelect).not.toHaveBeenCalled()
  },
})

export const ResizeEndMovesLater = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const handle = canvas.getByRole('button', {
      name: `Mover ${firstSample.title}`,
    })
    handle.focus()
    await expect(handle).toHaveFocus()
    await userEvent.keyboard('{Shift>}{ArrowDown}{/Shift}')
    await expect(args.onRecordReschedule).toHaveBeenCalledOnce()
    await expect(args.onRecordReschedule).toHaveBeenLastCalledWith(
      expect.objectContaining({
        end: new Date('2026-10-12T10:45:00.000Z'),
        recordKey: firstSample.id,
        start: new Date('2026-10-12T09:00:00.000Z'),
      }),
    )
  },
})

export const ResizeStartMovesEarlier = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const handle = canvas.getByRole('button', {
      name: `Mover ${firstSample.title}`,
    })
    handle.focus()
    await expect(handle).toHaveFocus()
    await userEvent.keyboard('{Alt>}{ArrowUp}{/Alt}')
    await expect(args.onRecordReschedule).toHaveBeenCalledOnce()
    await expect(args.onRecordReschedule).toHaveBeenLastCalledWith(
      expect.objectContaining({
        end: new Date('2026-10-12T10:30:00.000Z'),
        recordKey: firstSample.id,
        start: new Date('2026-10-12T08:45:00.000Z'),
      }),
    )
  },
})

export const RefusedMoveReturnsTheItem = meta.story({
  render: (args) => (
    <RefusedMoveCalendar onRecordReschedule={args.onRecordReschedule} />
  ),
  play: async ({ args, canvas, userEvent }) => {
    const itemText = () =>
      canvas.getByRole('button', { name: `Abrir ${firstSample.title}` })
        .parentElement?.textContent
    const before = itemText()

    canvas.getByRole('button', { name: `Mover ${firstSample.title}` }).focus()
    await userEvent.keyboard('{Alt>}{ArrowUp}{/Alt}')
    await expect(args.onRecordReschedule).toHaveBeenCalledOnce()
    await waitFor(() => expect(itemText()).not.toBe(before))

    releaseRefusedMove(false)
    await waitFor(() => expect(itemText()).toBe(before))
    await expect(itemText()).toBe(before)
  },
})

export const MonthOverflowListsHiddenItems = meta.story({
  args: { mode: 'month' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', {
        name: `Mostrar mais 1 item de ${overflowDayLabel}`,
      }),
    )
    const popup = await screen.findByRole('dialog')
    await waitFor(() => expect(popup).toBeVisible())
    await expect(
      within(popup).getAllByRole('button', { name: /^Abrir / }),
    ).toHaveLength(1)
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(screen.queryByRole('dialog')).toBeNull()
  },
})

export const MonthOverflowTitleSelectsTheDay = meta.story({
  args: { mode: 'month' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', {
        name: `Mostrar mais 1 item de ${overflowDayLabel}`,
      }),
    )
    const popup = await screen.findByRole('dialog')
    await waitFor(() => expect(popup).toBeVisible())
    await userEvent.click(
      screen.getByRole('button', {
        name: `Mostrar todos os 4 itens de ${overflowDayLabel}`,
      }),
    )
    await expect(args.onDaySelect).toHaveBeenCalledOnce()
    await expect(args.onDaySelect).toHaveBeenLastCalledWith({
      day: 14,
      month: 10,
      year: 2026,
    })
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await expect(screen.queryByRole('dialog')).toBeNull()
  },
})
