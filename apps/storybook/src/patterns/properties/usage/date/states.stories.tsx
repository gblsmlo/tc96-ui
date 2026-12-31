import { ptBR } from '@daypicker/react/locale'
import { properties as ptBRPropertyLabels } from '@tc96/locales/pt-BR/patterns/properties'
import { DateProperty } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { DateCanvas, dateControls } from './date-fixtures'

const meta = preview.meta({
  args: {
    ariaLabel: 'Data',
    calendarLocale: ptBR,
    labels: ptBRPropertyLabels.date,
    locale: 'pt-BR',
    onValueChange: fn(),
    timeZone: 'UTC',
    value: '2026-06-19T12:00:00.000Z',
  },
  component: DateProperty,
  decorators: [DateCanvas],
  parameters: { controls: dateControls },
  render: function Render({ onValueChange, ...args }) {
    const [value, setValue] = useState(args.value)
    return (
      <DateProperty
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
  title: 'Patterns/Properties/DateProperty/States',
})

/** No date yet; the fallback stands in. */
export const Empty = meta.story({ args: { value: null } })

/** The date with no calendar to open. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The calendar does not open. */
export const Disabled = meta.story({ args: { disabled: true } })
