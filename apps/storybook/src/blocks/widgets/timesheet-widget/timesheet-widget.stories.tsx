import type { Meta, StoryObj } from '@storybook/react-vite'
import { TimesheetWidget1 as TimesheetWidget1Block } from '@tc96/blocks/widgets/timesheet-widget/timesheet-widget-1'
import { TimesheetWidget2 as TimesheetWidget2Block } from '@tc96/blocks/widgets/timesheet-widget/timesheet-widget-2'
import { TimesheetWidget3 as TimesheetWidget3Block } from '@tc96/blocks/widgets/timesheet-widget/timesheet-widget-3'
import { TimesheetWidget4 as TimesheetWidget4Block } from '@tc96/blocks/widgets/timesheet-widget/timesheet-widget-4'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { timesheetWidget1PtBr } from './fixtures/timesheet-widget-1-texts.ts'
import { timesheetWidget1Args } from './fixtures/timesheet-widget-1.ts'
import { timesheetWidget2PtBr } from './fixtures/timesheet-widget-2-texts.ts'
import { timesheetWidget2Args } from './fixtures/timesheet-widget-2.ts'
import { timesheetWidget3PtBr } from './fixtures/timesheet-widget-3-texts.ts'
import { timesheetWidget3Args } from './fixtures/timesheet-widget-3.ts'
import { timesheetWidget4PtBr } from './fixtures/timesheet-widget-4-texts.ts'
import { timesheetWidget4Args } from './fixtures/timesheet-widget-4.ts'

const meta = {
  component: TimesheetWidget1Block,
  parameters: { layout: 'padded' },
  subcomponents: {
    TimesheetWidget2: TimesheetWidget2Block,
    TimesheetWidget3: TimesheetWidget3Block,
    TimesheetWidget4: TimesheetWidget4Block,
  },
  title: 'Blocks/Widgets/Timesheet',
} satisfies Meta<typeof TimesheetWidget1Block>

export default meta

export const TimesheetWidget1: StoryObj<typeof TimesheetWidget1Block> = {
  args: {
    ...timesheetWidget1Args,
    onEntryAdd: fn(),
    onEntryChange: fn(),
    onEntryRemove: fn(),
    onTimerStart: fn(),
    onTimerStop: fn(),
    onWeekChange: fn(),
    onWeekReopen: fn(),
    onWeekSubmit: fn(),
  },
  name: 'TimesheetWidget1',
  render: function Render(args) {
    const [entries, setEntries] = useState(args.entries)
    const [timer, setTimer] = useState(args.timer ?? null)
    const [submitted, setSubmitted] = useState(args.submitted ?? false)
    const [weekStart, setWeekStart] = useState(args.weekStart)
    const add = (entry: Omit<(typeof entries)[number], 'id'>) =>
      setEntries((all) => [...all, { ...entry, id: crypto.randomUUID() }])
    return (
      <div className="mx-auto w-full max-w-md">
        <TimesheetWidget1Block
          {...timesheetWidget1PtBr}
          {...args}
          entries={weekStart === args.weekStart ? entries : []}
          onEntryAdd={(entry) => {
            args.onEntryAdd(entry)
            add(entry)
          }}
          onEntryChange={(id, minutes) => {
            args.onEntryChange(id, minutes)
            setEntries((all) =>
              all.map((entry) =>
                entry.id === id ? { ...entry, minutes } : entry,
              ),
            )
          }}
          onEntryRemove={(id) => {
            args.onEntryRemove(id)
            setEntries((all) => all.filter((entry) => entry.id !== id))
          }}
          onTimerStart={(log) => {
            args.onTimerStart?.(log)
            setTimer({ ...log, startedAt: new Date() })
          }}
          onTimerStop={(entry) => {
            args.onTimerStop?.(entry)
            setTimer(null)
            add(entry)
          }}
          onWeekChange={(week) => {
            args.onWeekChange?.(week)
            setWeekStart(week)
          }}
          onWeekReopen={() => {
            args.onWeekReopen?.()
            setSubmitted(false)
          }}
          onWeekSubmit={() => {
            args.onWeekSubmit?.()
            setSubmitted(true)
          }}
          submitted={submitted}
          timer={timer}
          weekStart={weekStart}
        />
      </div>
    )
  },
}

export const TimesheetWidget2: StoryObj<typeof TimesheetWidget2Block> = {
  args: {
    ...timesheetWidget2Args,
    onActivityAdd: fn(),
    onFill: fn(),
    onMinutesChange: fn(),
    onWeekChange: fn(),
    onWeekReopen: fn(),
    onWeekSubmit: fn(),
  },
  name: 'TimesheetWidget2',
  render: function Render(args) {
    const [activities, setActivities] = useState(args.activities)
    const [submitted, setSubmitted] = useState(args.submitted ?? false)
    return (
      <div className="mx-auto w-full max-w-5xl">
        <TimesheetWidget2Block
          {...timesheetWidget2PtBr}
          {...args}
          activities={activities}
          onMinutesChange={(change) => {
            args.onMinutesChange(change)
            setActivities((all) =>
              all.map((activity) =>
                activity.id === change.activityId
                  ? {
                      ...activity,
                      minutes: {
                        ...activity.minutes,
                        [change.day]: change.minutes,
                      },
                    }
                  : activity,
              ),
            )
          }}
          onWeekReopen={() => {
            args.onWeekReopen?.()
            setSubmitted(false)
          }}
          onWeekSubmit={() => {
            args.onWeekSubmit?.()
            setSubmitted(true)
          }}
          submitted={submitted}
        />
      </div>
    )
  },
}

export const TimesheetWidget3: StoryObj<typeof TimesheetWidget3Block> = {
  args: {
    ...timesheetWidget3Args,
    onLog: fn(),
    onTimerStart: fn(),
    onTimerStop: fn(),
  },
  name: 'TimesheetWidget3',
  render: function Render(args) {
    const [days, setDays] = useState(args.days)
    const [startedAt, setStartedAt] = useState(args.startedAt ?? null)
    const log = (minutes: number) =>
      setDays((all) =>
        all.map((day) =>
          day.day === args.today
            ? { ...day, minutes: day.minutes + minutes }
            : day,
        ),
      )
    return (
      <div className="mx-auto w-full max-w-xs">
        <TimesheetWidget3Block
          {...timesheetWidget3PtBr}
          {...args}
          days={days}
          onLog={(minutes) => {
            args.onLog(minutes)
            log(minutes)
          }}
          onTimerStart={() => {
            args.onTimerStart?.()
            setStartedAt(new Date())
          }}
          onTimerStop={(minutes) => {
            args.onTimerStop?.(minutes)
            setStartedAt(null)
            log(minutes)
          }}
          startedAt={startedAt}
        />
      </div>
    )
  },
}

export const TimesheetWidget4: StoryObj<typeof TimesheetWidget4Block> = {
  args: { ...timesheetWidget4Args, onTimerStart: fn(), onTimerStop: fn() },
  name: 'TimesheetWidget4',
  render: function Render(args) {
    const [startedAt, setStartedAt] = useState(args.startedAt)
    return (
      <TimesheetWidget4Block
        {...timesheetWidget4PtBr}
        {...args}
        onTimerStart={() => {
          args.onTimerStart()
          setStartedAt(new Date())
        }}
        onTimerStop={(minutes) => {
          args.onTimerStop(minutes)
          setStartedAt(null)
        }}
        startedAt={startedAt}
      />
    )
  },
}
