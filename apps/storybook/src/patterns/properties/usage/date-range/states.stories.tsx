import { ptBR } from '@daypicker/react/locale'
import { properties as ptBRPropertyLabels } from '@tc96/locales/pt-BR/patterns/properties'
import { DateRangeProperty } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { DateRangeCanvas, dateRangeControls } from './date-range-fixtures'

const meta = preview.meta({
  args: {
    ariaLabel: 'Período',
    calendarLocale: ptBR,
    labels: ptBRPropertyLabels.dateRange,
    locale: 'pt-BR',
    onValueChange: fn(),
    value: { from: new Date(2026, 5, 19), to: new Date(2026, 5, 26) },
  },
  component: DateRangeProperty,
  decorators: [DateRangeCanvas],
  parameters: { controls: dateRangeControls },
  render: function Render({ onValueChange, ...args }) {
    const [value, setValue] = useState(args.value)
    return (
      <DateRangeProperty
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
  title: 'Patterns/Properties/DateRangeProperty/States',
})

/** No period yet; the fallback stands in. */
export const Empty = meta.story({ args: { value: undefined } })

/** The period with no calendar to open. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The calendar does not open. */
export const Disabled = meta.story({ args: { disabled: true } })
