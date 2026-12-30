import { ptBR } from '@daypicker/react/locale'
import { properties as ptBRPropertyLabels } from '@tc96/locales/pt-BR/patterns/properties'
import { ScheduleProperty } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { scheduleToday, timedWeeklySchedule } from './schedule-data'
import { ScheduleCanvas, scheduleControls } from './schedule-fixtures'

const meta = preview.meta({
  args: {
    ariaLabel: 'Data',
    calendarLocale: ptBR,
    labels: ptBRPropertyLabels.schedule,
    locale: 'pt-BR',
    onValueChange: fn(),
    today: scheduleToday,
    value: timedWeeklySchedule,
  },
  component: ScheduleProperty,
  decorators: [ScheduleCanvas],
  parameters: { controls: scheduleControls },
  render: function Render({ onValueChange, ...args }) {
    const [value, setValue] = useState(args.value)
    return (
      <ScheduleProperty
        {...args}
        onValueChange={(next) => {
          setValue(next)
          onValueChange?.(next)
        }}
        value={value}
      />
    )
  },
  tags: ['!autodocs'],
  title: 'Patterns/Properties/ScheduleProperty/Variants',
})

/** The value with no fill, for a table cell or a list of details. */
export const Plain = meta.story({ args: { variant: 'plain' } })
