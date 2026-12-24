import { ptBR } from '@daypicker/react/locale'
import { type ArgTypes, type Decorator } from '@storybook/react-vite'
import {
  DateProperty,
  type DatePropertyProps,
  type PropertyVariant,
} from '@tc96/patterns'
import { useState } from 'react'
import { ptBRPropertyLabels } from '../../properties-labels'

const dateLocales = ['en-US', 'pt-BR'] as const

const dateCalendarLocales = ['default', 'ptBR'] as const

const propertyVariants = [
  'badge',
  'plain',
] as const satisfies readonly PropertyVariant[]

export interface DateControls {
  allowClear: boolean
  ariaLabel: string
  calendarLocale: (typeof dateCalendarLocales)[number]
  disabled: boolean
  displayLabel: string
  isOverdue: boolean
  labelsClear: string
  labelsFallback: string
  locale: (typeof dateLocales)[number]
  readOnly: boolean
  tooltip: boolean
  value: string
  variant: PropertyVariant
}

export const dateArgs: DateControls = {
  allowClear: true,
  ariaLabel: 'Data',
  calendarLocale: 'ptBR',
  disabled: false,
  displayLabel: '',
  isOverdue: false,
  labelsClear: ptBRPropertyLabels.date.clear,
  labelsFallback: ptBRPropertyLabels.date.fallback,
  locale: 'pt-BR',
  readOnly: false,
  tooltip: false,
  value: '2026-06-19T12:00:00.000Z',
  variant: 'badge',
}

export const dateArgTypes: Partial<ArgTypes<DateControls>> = {
  allowClear: {
    control: 'boolean',
    description:
      'The `allowClear` of `DateProperty`: adds the clear button under the calendar.',
  },
  ariaLabel: {
    control: 'text',
    description:
      'The `ariaLabel` of `DateProperty`: the start of the trigger name and the name of the popup.',
  },
  calendarLocale: {
    control: 'inline-radio',
    description:
      'The `calendarLocale` of `DateProperty`: `ptBR` passes the DayPicker Portuguese locale to the calendar.',
    options: dateCalendarLocales,
  },
  disabled: {
    control: 'boolean',
    description: 'The `disabled` of `DateProperty`: the trigger does not open.',
  },
  displayLabel: {
    control: 'text',
    description:
      'The `displayLabel` of `DateProperty`; empty shows the date formatted by `locale`.',
  },
  isOverdue: {
    control: 'boolean',
    description:
      'The `isOverdue` of `DateProperty`: a heavier weight and `data-overdue`.',
  },
  labelsClear: {
    control: 'text',
    description:
      '`labels.clear` of `DateProperty`: the text of the clear button that `allowClear` adds.',
  },
  labelsFallback: {
    control: 'text',
    description:
      '`labels.fallback` of `DateProperty`: the label while `value` is empty.',
  },
  locale: {
    control: 'inline-radio',
    description:
      'The `locale` of `DateProperty`: formats the label and the tooltip.',
    options: dateLocales,
  },
  readOnly: {
    control: 'boolean',
    description:
      'The `readOnly` of `DateProperty`: renders the value with no trigger.',
  },
  tooltip: {
    control: 'boolean',
    description:
      'The `tooltip` of `DateProperty`: hovering or focusing the date shows the full date and time.',
  },
  value: {
    control: 'text',
    description:
      'The `value` of `DateProperty`, an ISO string; empty passes `null`.',
  },
  variant: {
    control: 'inline-radio',
    description: 'The `variant` of `DateProperty`.',
    options: propertyVariants,
  },
}

type StatefulDateProps = Omit<DatePropertyProps, 'onValueChange'> & {
  onPick?: DatePropertyProps['onValueChange']
}

export function StatefulDate({
  onPick,
  value: initialValue,
  ...props
}: Readonly<StatefulDateProps>) {
  const [value, setValue] = useState(initialValue)

  return (
    <DateProperty
      {...props}
      onValueChange={(next) => {
        setValue(next)
        onPick?.(next)
      }}
      value={value}
      labels={{ ...ptBRPropertyLabels.date, ...props.labels }}
    />
  )
}

export const ComposedDate = ({
  calendarLocale,
  displayLabel,
  labelsClear,
  labelsFallback,
  value,
  ...props
}: Readonly<DateControls>) => (
  <StatefulDate
    {...props}
    calendarLocale={calendarLocale === 'ptBR' ? ptBR : undefined}
    displayLabel={displayLabel || undefined}
    key={value}
    labels={{ clear: labelsClear, fallback: labelsFallback }}
    timeZone="UTC"
    value={value || null}
  />
)

export const DateCanvas: Decorator = (Story) => (
  <div className="flex min-h-96 items-start p-4">
    <Story />
  </div>
)
