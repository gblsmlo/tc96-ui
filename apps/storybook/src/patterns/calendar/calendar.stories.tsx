import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  type CalendarDate,
  CalendarEventChip,
  CalendarEventChipOpenTrigger,
  CalendarEventChipTime,
  CalendarEventChipTitle,
  CalendarItemSkeleton,
  type CalendarRecordReschedule,
  type CalendarSlot,
  CalendarView,
} from '@tc96/ui/patterns'
import { metaComponent } from '../../test-utils/meta-component'
import { CalendarCanvas, EventChipCanvas } from './calendar-canvas.tsx'
import {
  type CalendarControls,
  calendarControlArgs,
  calendarControlArgTypes,
} from './calendar-controls.ts'
import {
  CalendarFrame,
  ComposedCalendar,
  StatefulCalendar,
} from './calendar-layouts.tsx'
import '@storybook/react-vite'
import { useEffect, useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { sleep } from '../../test-utils/sleep'
import {
  ANCHOR,
  type CalendarTestRecord,
  collectionOf,
  NOW,
  scheduleOf,
  TIME_ZONE,
} from '../collection/fixtures/calendar-view-harness'
import { CalendarWorkspace } from '../collection/fixtures/calendar-workspace'
import {
  type CalendarSample,
  calendarSamples,
  completedSampleId,
} from './calendar-data.ts'

const meta = {
  args: calendarControlArgs,
  argTypes: calendarControlArgTypes,
  component: metaComponent(CalendarView),
  decorators: [CalendarCanvas],
  parameters: {
    controls: {
      exclude: [
        'completed',
        'empty',
        'loading',
        'mode',
        'tone',
        'weekStartsOn',
      ],
    },
  },
  render: (args) => <ComposedCalendar {...args} />,
  subcomponents: {
    CalendarEventChip,
    CalendarEventChipOpenTrigger,
    CalendarEventChipTime,
    CalendarEventChipTitle,
    CalendarItemSkeleton,
  },
  title: 'Patterns/Calendar',
} satisfies Meta<CalendarControls & CalendarBehaviorArgs>

export default meta

type Story = StoryObj<CalendarControls & CalendarBehaviorArgs>

export const Default: Story = {}

export const Day: Story = {
  args: { mode: 'day' },
}

export const Month: Story = {
  args: { mode: 'month' },
}

export const WeekStartsOnMonday: Story = {
  args: { weekStartsOn: 1 },
  name: 'weekStartsOn 1',
}

export const Loading: Story = {
  args: { empty: true, loading: true },
}

export const Empty: Story = {
  args: { empty: true },
}

export const TonePrimary: Story = {
  args: { tone: 'primary' },
  name: 'Tone primary',
}

export const ToneSuccess: Story = {
  args: { tone: 'success' },
  name: 'Tone success',
}

export const ToneWarning: Story = {
  args: { tone: 'warning' },
  name: 'Tone warning',
}

export const ToneDestructive: Story = {
  args: { tone: 'destructive' },
  name: 'Tone destructive',
}

export const Completed: Story = {
  args: { completed: true },
}

export const WithoutTime: Story = {
  render: () => <ComposedCalendar {...calendarControlArgs} time={false} />,
}

export const WithItemAction: Story = {
  render: () => <ComposedCalendar {...calendarControlArgs} action />,
}

export const WithoutOpenTrigger: Story = {
  render: () => (
    <ComposedCalendar {...calendarControlArgs} openTrigger={false} />
  ),
}

interface CalendarBehaviorArgs {
  onAction: (record: CalendarSample) => void
  onOpen: (record: CalendarSample) => void
  onRecordReschedule: (change: CalendarRecordReschedule<CalendarSample>) => void
  onDaySelect: (date: CalendarDate) => void
  onSlotSelect: (slot: CalendarSlot) => void
}

const LOAD_DELAY = 2000

const sampleById = (id: string) => {
  const sample = calendarSamples.find((current) => current.id === id)
  if (!sample) throw new Error(`The fixture has no ${id}.`)
  return sample
}

const completedSample = sampleById(completedSampleId)

const blockSample = sampleById('item-8')

const actionSample = sampleById('item-2')

const overflowDay = '2026-10-14'

function LoadingWorkspace() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    sleep(LOAD_DELAY).then(() => {
      if (active) setLoading(false)
    })
    return () => {
      active = false
    }
  }, [])

  return (
    <CalendarWorkspace
      key={String(loading)}
      loading={loading}
      {...(loading ? { initialEvents: [] } : {})}
    />
  )
}

const calendarOf = (canvasElement: HTMLElement) => {
  const node = canvasElement.querySelector<HTMLElement>('[data-calendar-mode]')
  if (!node) throw new Error('The story did not render the calendar.')
  return node
}

const firstDateOf = (canvasElement: HTMLElement) =>
  calendarOf(canvasElement)
    .querySelector('[data-calendar-date]')
    ?.getAttribute('data-calendar-date')

const centerOf = (element: Element) => {
  const box = element.getBoundingClientRect()
  return element.ownerDocument.elementFromPoint(
    box.left + box.width / 2,
    box.top + box.height / 2,
  )
}

const itemOf = (trigger: HTMLElement) => {
  const item = trigger.closest('article')
  if (!item) throw new Error('The open trigger is outside the item.')
  return item
}

export const LoadsIntoItems: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LoadingWorkspace />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(calendarOf(canvasElement)).toHaveAttribute('aria-busy', 'true')
    await expect(
      canvas.getAllByRole('status', { name: 'Carregando compromisso' }).length,
    ).toBeGreaterThan(0)

    await waitFor(
      () => expect(calendarOf(canvasElement)).not.toHaveAttribute('aria-busy'),
      { timeout: LOAD_DELAY * 2 },
    )
    await expect(
      canvas.queryAllByRole('status', { name: 'Carregando compromisso' }),
    ).toHaveLength(0)
    await expect(
      (await canvas.findAllByRole('button', { name: /^Abrir / })).length,
    ).toBeGreaterThan(0)
  },
}

export const ReloadKeepsItems: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <CalendarWorkspace loading />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const expectItemsStay = async () => {
      await expect(calendarOf(canvasElement)).toHaveAttribute(
        'aria-busy',
        'true',
      )
      await expect(
        (await canvas.findAllByRole('button', { name: /^Abrir / })).length,
      ).toBeGreaterThan(0)
      await expect(
        canvasElement.querySelector('[data-slot="calendar-item-skeleton"]'),
      ).toBeNull()
      await expect(
        canvas.queryAllByRole('button', { name: /^Mover / }),
      ).toHaveLength(0)
    }

    await expectItemsStay()

    await userEvent.click(canvas.getByRole('button', { name: 'Mês' }))
    await waitFor(() =>
      expect(calendarOf(canvasElement)).toHaveAttribute(
        'data-calendar-mode',
        'month',
      ),
    )
    await expectItemsStay()
  },
}

export const ModeSwitchesTheGrid: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <CalendarWorkspace />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const weekStart = firstDateOf(canvasElement)
    await expect(
      canvasElement.querySelector('[data-slot="calendar-time-grid"]'),
    ).not.toBeNull()

    await userEvent.click(canvas.getByRole('button', { name: 'Mês' }))
    await waitFor(() =>
      expect(calendarOf(canvasElement)).toHaveAttribute(
        'data-calendar-mode',
        'month',
      ),
    )
    await expect(
      canvasElement.querySelector('[data-slot="calendar-month-grid"]'),
    ).not.toBeNull()

    await userEvent.click(canvas.getByRole('button', { name: 'Semana' }))
    await waitFor(() =>
      expect(calendarOf(canvasElement)).toHaveAttribute(
        'data-calendar-mode',
        'week',
      ),
    )
    await expect(firstDateOf(canvasElement)).toBe(weekStart)
  },
}

export const AnchorMovesThePeriod: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <CalendarWorkspace />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const weekStart = firstDateOf(canvasElement)

    await userEvent.click(
      canvas.getByRole('button', { name: 'Próximo período' }),
    )
    await waitFor(() => expect(firstDateOf(canvasElement)).not.toBe(weekStart))

    await userEvent.click(
      canvas.getByRole('button', { name: 'Período anterior' }),
    )
    await waitFor(() => expect(firstDateOf(canvasElement)).toBe(weekStart))
  },
}

export const OpenTriggerCoversTheItem: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onOpen: fn() },
  render: ({ onOpen }) => (
    <ComposedCalendar {...calendarControlArgs} onOpen={onOpen} />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const open = canvas.getByRole('button', {
      name: `Abrir ${completedSample.title}`,
    })
    const title = within(itemOf(open)).getByText(completedSample.title)

    const hit = centerOf(title)
    await expect(hit).toBe(open)
    await userEvent.click(hit as Element)
    await expect(args.onOpen).toHaveBeenCalledOnce()
    await expect(args.onOpen).toHaveBeenLastCalledWith(
      expect.objectContaining({ id: completedSample.id }),
    )
  },
}

export const OpenTriggerTakesKeyboardFocus: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onOpen: fn() },
  render: ({ onOpen }) => (
    <ComposedCalendar {...calendarControlArgs} onOpen={onOpen} />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const open = canvas.getByRole('button', {
      name: `Abrir ${completedSample.title}`,
    })
    const item = itemOf(open)
    await expect(getComputedStyle(item).boxShadow).toBe('none')

    canvas
      .getByRole('button', { name: `Mover ${completedSample.title}` })
      .focus()
    await userEvent.tab()
    await expect(open).toHaveFocus()
    await waitFor(() =>
      expect(getComputedStyle(item).boxShadow).not.toBe('none'),
    )

    await userEvent.keyboard('{Enter}')
    await expect(args.onOpen).toHaveBeenCalledOnce()
    await expect(args.onOpen).toHaveBeenLastCalledWith(
      expect.objectContaining({ id: completedSample.id }),
    )
  },
}

export const BlockTimeOpensTheItem: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onOpen: fn() },
  render: ({ onOpen }) => (
    <ComposedCalendar {...calendarControlArgs} onOpen={onOpen} />
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const open = canvas.getByRole('button', {
      name: `Abrir ${blockSample.title}`,
    })
    const block = itemOf(open)
    await expect(block).toHaveAttribute('data-display', 'block')

    const hit = centerOf(within(block).getByText('09:30'))
    await expect(hit).toBe(open)
    await userEvent.click(hit as Element)
    await expect(args.onOpen).toHaveBeenCalledOnce()
    await expect(args.onOpen).toHaveBeenLastCalledWith(
      expect.objectContaining({ id: blockSample.id }),
    )
  },
}

export const ItemActionStaysAboveTheTrigger: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onAction: fn(), onOpen: fn() },
  render: ({ onAction, onOpen }) => (
    <ComposedCalendar
      {...calendarControlArgs}
      action
      onAction={onAction}
      onOpen={onOpen}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const action = within(canvasElement).getByRole('button', {
      name: `Concluir ${actionSample.title}`,
    })

    const hit = centerOf(action)
    await expect(hit?.closest('button')).toBe(action)
    await userEvent.click(hit as Element)
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenLastCalledWith(
      expect.objectContaining({ id: actionSample.id }),
    )
    await expect(args.onOpen).not.toHaveBeenCalled()
  },
}

export const SelectsTheSlotUnderThePointer: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onSlotSelect: fn() },
  render: ({ onSlotSelect }) => (
    <CalendarFrame>
      <StatefulCalendar
        initialRecords={calendarSamples}
        mode="week"
        onSlotSelect={onSlotSelect}
      />
    </CalendarFrame>
  ),
  play: async ({ args, canvasElement }) => {
    const column = canvasElement.querySelector<HTMLElement>(
      '[data-slot="calendar-time-grid"] [data-calendar-date="2026-10-11"]',
    )
    if (!column) throw new Error('The time grid has no October 11 column.')
    const box = column.getBoundingClientRect()
    const coords = {
      clientX: box.left + box.width / 2,
      clientY: box.top + (box.height * (10 * 60 + 37)) / 1440,
    }

    await userEvent.pointer([
      { coords, keys: '[MouseLeft>]', target: column },
      { coords, keys: '[/MouseLeft]', target: column },
    ])
    await expect(args.onSlotSelect).toHaveBeenCalledOnce()
    await expect(args.onSlotSelect).toHaveBeenLastCalledWith({
      day: { day: 11, month: 10, year: 2026 },
      endMinutes: 10 * 60 + 45,
      startMinutes: 10 * 60 + 30,
    })
  },
}

export const EmptyRendersTheBareGrid: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CalendarFrame>
      <StatefulCalendar initialRecords={[]} mode="week" />
    </CalendarFrame>
  ),
  play: async ({ canvasElement }) => {
    const calendar = calendarOf(canvasElement)
    await expect(calendar).not.toHaveAttribute('aria-busy')
    await expect(
      calendar.querySelectorAll(
        '[data-slot="calendar-time-grid"] [data-calendar-date]',
      ),
    ).toHaveLength(7)
    await expect(
      calendar.querySelectorAll('[data-calendar-all-day-date]'),
    ).toHaveLength(7)
    await expect(calendar.querySelector('[data-calendar-item-id]')).toBeNull()
    await expect(
      calendar.querySelector('[data-slot="calendar-item-skeleton"]'),
    ).toBeNull()
    await expect(
      calendar.querySelector('[data-slot="calendar-now-line"]'),
    ).not.toBeNull()
  },
}

export const ResizesWithTheKeyboard: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onRecordReschedule: fn() },
  render: ({ onRecordReschedule }) => (
    <CalendarFrame>
      <StatefulCalendar
        initialRecords={calendarSamples}
        mode="week"
        onRecordReschedule={onRecordReschedule}
      />
    </CalendarFrame>
  ),
  play: async ({ args, canvasElement }) => {
    const handle = within(canvasElement).getByRole('button', {
      name: `Mover ${completedSample.title}`,
    })

    handle.focus()
    await userEvent.keyboard('{Shift>}{ArrowDown}{/Shift}')
    await expect(args.onRecordReschedule).toHaveBeenCalledOnce()
    await expect(args.onRecordReschedule).toHaveBeenLastCalledWith(
      expect.objectContaining({
        end: new Date('2026-10-12T10:45:00.000Z'),
        recordKey: completedSample.id,
        start: new Date('2026-10-12T09:00:00.000Z'),
      }),
    )

    await userEvent.keyboard('{Alt>}{ArrowUp}{/Alt}')
    await expect(args.onRecordReschedule).toHaveBeenCalledTimes(2)
    await expect(args.onRecordReschedule).toHaveBeenLastCalledWith(
      expect.objectContaining({
        end: new Date('2026-10-12T10:45:00.000Z'),
        recordKey: completedSample.id,
        start: new Date('2026-10-12T08:45:00.000Z'),
      }),
    )
  },
}

export const RejectedRecordHasNoHandle: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onRecordReschedule: fn() },
  render: ({ onRecordReschedule }) => (
    <CalendarFrame>
      <StatefulCalendar
        canRescheduleRecord={(record) => record.id !== completedSample.id}
        initialRecords={calendarSamples}
        mode="week"
        onRecordReschedule={onRecordReschedule}
      />
    </CalendarFrame>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.queryByRole('button', { name: `Mover ${completedSample.title}` }),
    ).toBeNull()
    const lockedItem = canvasElement.querySelector(
      `[data-calendar-item-id="${completedSample.id}"]`,
    )
    await expect(lockedItem).not.toBeNull()
    await expect(
      lockedItem?.querySelectorAll('[data-calendar-item-resize]'),
    ).toHaveLength(0)
    await expect(lockedItem).not.toHaveAttribute('data-calendar-item-draggable')

    await expect(
      canvas.getByRole('button', { name: `Mover ${actionSample.title}` }),
    ).toBeInTheDocument()
  },
}

const overflowTriggerName = /^Mostrar mais 1 item de /

export const MonthOverflowListsHiddenItems: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CalendarFrame>
      <StatefulCalendar initialRecords={calendarSamples} mode="month" />
    </CalendarFrame>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const cell = canvasElement.querySelector<HTMLElement>(
      `[data-calendar-date="${overflowDay}"]`,
    )
    if (!cell) throw new Error('The month grid has no overflow day cell.')
    const visible = within(cell)
      .getAllByRole('button', { name: /^Abrir / })
      .map((button) => button.getAttribute('aria-label'))
    await expect(visible).toHaveLength(3)

    await userEvent.click(
      canvas.getByRole('button', { name: overflowTriggerName }),
    )
    const popup = await screen.findByRole('dialog')
    const hidden = within(popup)
      .getAllByRole('button', { name: /^Abrir / })
      .map((button) => button.getAttribute('aria-label'))
    await expect(hidden).toHaveLength(1)
    await expect(visible).not.toContain(hidden[0])

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const MonthOverflowTitleSelectsDay: Story = {
  tags: ['!dev', '!autodocs'],
  args: { onDaySelect: fn() },
  render: ({ onDaySelect }) => (
    <CalendarFrame>
      <StatefulCalendar
        initialRecords={calendarSamples}
        mode="month"
        onDaySelect={onDaySelect}
      />
    </CalendarFrame>
  ),
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: overflowTriggerName }),
    )
    const popup = await screen.findByRole('dialog')
    await userEvent.click(
      within(popup).getByRole('button', {
        name: /^Mostrar todos os 4 itens/,
      }),
    )

    await expect(args.onDaySelect).toHaveBeenCalledOnce()
    await expect(args.onDaySelect).toHaveBeenLastCalledWith({
      day: 14,
      month: 10,
      year: 2026,
    })
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}

export const TeamAgenda: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <CalendarWorkspace />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvasElement.querySelector('[data-slot="calendar-view"]'),
    ).toHaveAttribute('data-calendar-mode', 'week')
    await expect(
      canvas.getByRole('button', { name: 'Abrir Demo para Banco Aurora' }),
    ).toBeInTheDocument()
    await expect(
      canvas.getAllByRole('button', { name: 'Abrir Férias do Diego' }).length,
    ).toBeGreaterThan(1)
  },
}

export const MonthOverview: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <CalendarWorkspace defaultMode="month" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvasElement.querySelector('[data-slot="calendar-view"]'),
    ).toHaveAttribute('data-calendar-mode', 'month')
    await expect(
      canvas.getByRole('button', {
        name: 'Abrir Visita à Logística Rápida',
      }),
    ).toBeInTheDocument()
  },
}

const slotClassName =
  'flex h-4 min-w-12 items-center justify-center rounded-sm border border-dashed px-1 text-[0.625rem] text-muted-foreground'

const anatomyRecords: CalendarTestRecord[] = [
  {
    end: '2026-08-10T13:00:00.000Z',
    id: 'timed',
    start: '2026-08-10T12:00:00.000Z',
    title: 'renderRecord',
  },
  {
    end: null,
    id: 'all-day',
    isAllDay: true,
    start: '2026-08-12T03:00:00.000Z',
    title: 'renderRecord',
  },
  {
    end: '2026-08-13T16:30:00.000Z',
    id: 'block',
    start: '2026-08-13T14:00:00.000Z',
    title: 'renderRecord',
  },
]

export const Anatomy: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [CalendarCanvas],
  render: () => (
    <CalendarFrame>
      <CalendarView<CalendarTestRecord>
        anchor={new Date(ANCHOR)}
        collection={collectionOf(anatomyRecords)}
        getRecordSchedule={scheduleOf}
        mode="week"
        now={NOW}
        renderRecord={(record, context) => (
          <CalendarEventChip
            display={context.placement === 'time-grid' ? 'block' : 'chip'}
          >
            <CalendarEventChipTitle>
              <span className={slotClassName}>{record.title}</span>
            </CalendarEventChipTitle>
          </CalendarEventChip>
        )}
        timeZone={TIME_ZONE}
      />
    </CalendarFrame>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('[data-slot="calendar-view"]'),
    ).toHaveAttribute('data-calendar-mode', 'week')
    await expect(
      canvasElement.querySelector('[data-slot="calendar-time-grid"]'),
    ).not.toBeNull()
  },
}

export const EventChipAnatomy: Story = {
  tags: ['!dev', '!autodocs'],
  decorators: [EventChipCanvas],
  render: () => (
    <div className="flex flex-col gap-3">
      <CalendarEventChip display="chip">
        <CalendarEventChipTime>
          <span className={slotClassName}>Time</span>
        </CalendarEventChipTime>
        <CalendarEventChipTitle>
          <span className={slotClassName}>Title</span>
        </CalendarEventChipTitle>
        <CalendarEventChipOpenTrigger aria-label="OpenTrigger" />
      </CalendarEventChip>
      <div className="@container-size/calendar-item h-14">
        <CalendarEventChip display="block">
          <CalendarEventChipTime>
            <span className={slotClassName}>Time</span>
          </CalendarEventChipTime>
          <CalendarEventChipTitle>
            <span className={slotClassName}>Title</span>
          </CalendarEventChipTitle>
          <CalendarEventChipOpenTrigger aria-label="OpenTrigger" />
        </CalendarEventChip>
      </div>
      <CalendarItemSkeleton label="CalendarItemSkeleton" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const slot of [
      'calendar-event-chip',
      'calendar-event-chip-time',
      'calendar-event-chip-title',
      'calendar-event-chip-open-trigger',
      'calendar-item-skeleton',
    ]) {
      await expect(
        canvasElement.querySelector(`[data-slot="${slot}"]`),
      ).not.toBeNull()
    }
  },
}
