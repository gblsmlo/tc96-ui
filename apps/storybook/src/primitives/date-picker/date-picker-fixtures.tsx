import type { DateRange } from '@daypicker/react'
import { CalendarBlankIcon } from '@phosphor-icons/react'
import type { ArgTypes, Decorator } from '@storybook/react-vite'
import {
  addDays,
  formatDate,
  isValidDate,
  parseDateValue,
} from '@tc96/core/helpers/date'
import { Button } from '@tc96/primitives/button'
import { Calendar } from '@tc96/primitives/calendar'
import { Field, FieldDescription, FieldLabel } from '@tc96/primitives/field'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@tc96/primitives/input-group'
import { Popover, PopoverPopup, PopoverTrigger } from '@tc96/primitives/popover'
import {
  type ChangeEvent,
  type ComponentProps,
  useId,
  useRef,
  useState,
} from 'react'

type CalendarProps = ComponentProps<typeof Calendar>

type PopoverRootProps = ComponentProps<typeof Popover>

type PopoverActions = NonNullable<
  NonNullable<PopoverRootProps['actionsRef']>['current']
>

export type DatePickerStoryArgs = {
  placeholder: string
  closeOnSelect?: boolean
  defaultOpen?: boolean
  icon?: boolean
  initialDate?: Date
  presets?: boolean
  onOpenChange?: PopoverRootProps['onOpenChange']
  onPick?: (value: Date | DateRange | undefined) => void
}

type ComposedDatePickerProps = DatePickerStoryArgs &
  Pick<
    CalendarProps,
    'captionLayout' | 'disabled' | 'mode' | 'numberOfMonths'
  > & {
    id?: string
  }

const locale = 'en-US'

export const sampleToday = new Date(2026, 2, 27)

export const sampleDate = new Date(2026, 2, 12)

const sampleRange: DateRange = { from: sampleDate, to: new Date(2026, 2, 18) }

export const popupLabels = {
  range: 'Choose a date range',
  single: 'Choose a date',
}

export const datePickerArgs = {
  icon: true,
  placeholder: 'Pick a date',
  presets: false,
}

export const datePickerControls = {
  include: [
    'mode',
    'captionLayout',
    'numberOfMonths',
    'presets',
    'icon',
    'placeholder',
  ],
}

export const datePickerArgTypes = {
  captionLayout: {
    control: 'inline-radio',
    options: ['label', 'dropdown', 'dropdown-months', 'dropdown-years'],
  },
  mode: { control: 'inline-radio', options: ['single', 'range'] },
  numberOfMonths: { control: 'inline-radio', options: [1, 2] },
  presets: { control: 'boolean' },
} satisfies Partial<ArgTypes<ComposedDatePickerProps>>

export const fieldLabel = 'Start date'

export const inputLabel = 'Date'

export const inputTriggerLabel = 'Open calendar'

export const DatePickerCanvas: Decorator = (Story) => (
  <div className="w-72 max-w-full">
    <Story />
  </div>
)

const presetsFrom = (today: Date) => [
  { label: 'Today', value: today },
  { label: 'Tomorrow', value: addDays(today, 1) },
  { label: 'In 3 days', value: addDays(today, 3) },
  { label: 'In a week', value: addDays(today, 7) },
]

const isSameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString()

const formatRange = (range: DateRange | undefined) => {
  if (!range?.from) return undefined
  const start = formatDate(range.from, 'date', { locale })
  if (!range.to || isSameDay(range.from, range.to)) return start
  return `${start} - ${formatDate(range.to, 'date', { locale })}`
}

const toInputValue = (date: Date) =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')

const DatePickerState = ({
  captionLayout,
  closeOnSelect,
  defaultOpen,
  disabled,
  icon,
  id,
  initialDate,
  mode,
  numberOfMonths,
  onOpenChange,
  onPick,
  placeholder,
  presets,
}: Readonly<ComposedDatePickerProps>) => {
  const actionsRef = useRef<PopoverActions>(null)
  const [date, setDate] = useState(initialDate)
  const [range, setRange] = useState<DateRange | undefined>(sampleRange)
  const [month, setMonth] = useState(initialDate ?? sampleDate)

  const close = () => actionsRef.current?.close()

  const pickDate = (value: Date | undefined) => {
    setDate(value)
    onPick?.(value)
    if (closeOnSelect && value) close()
  }

  const pickRange = (value: DateRange | undefined) => {
    setRange(value)
    onPick?.(value)
    const complete = value?.from && value.to && !isSameDay(value.from, value.to)
    if (closeOnSelect && complete) close()
  }

  const calendarProps = {
    captionLayout,
    className: presets ? 'max-sm:pb-3 sm:ps-2' : undefined,
    disabled,
    month,
    numberOfMonths,
    onMonthChange: setMonth,
    today: sampleToday,
  }

  const calendar =
    mode === 'range' ? (
      <Calendar
        {...calendarProps}
        mode="range"
        onSelect={pickRange}
        selected={range}
      />
    ) : (
      <Calendar
        {...calendarProps}
        mode="single"
        onSelect={pickDate}
        selected={date}
      />
    )

  const value =
    mode === 'range'
      ? formatRange(range)
      : date && formatDate(date, 'dateLong', { locale })

  return (
    <Popover
      actionsRef={actionsRef}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    >
      <PopoverTrigger
        id={id}
        render={<Button className="w-full justify-start" variant="outline" />}
      >
        {icon ? <CalendarBlankIcon aria-hidden="true" /> : null}
        {value ?? placeholder}
      </PopoverTrigger>
      <PopoverPopup
        aria-label={popupLabels[mode === 'range' ? 'range' : 'single']}
      >
        {presets ? (
          <div className="flex max-sm:flex-col">
            <div className="relative py-1 ps-1 max-sm:order-1 max-sm:border-t">
              <div className="flex h-full flex-col sm:border-e sm:pe-3">
                {presetsFrom(sampleToday).map((preset) => (
                  <Button
                    className="w-full justify-start"
                    key={preset.label}
                    onClick={() => {
                      setMonth(preset.value)
                      pickDate(preset.value)
                    }}
                    size="sm"
                    variant="ghost"
                  >
                    {preset.label}
                  </Button>
                ))}
              </div>
            </div>
            {calendar}
          </div>
        ) : (
          calendar
        )}
      </PopoverPopup>
    </Popover>
  )
}

export const ComposedDatePicker = (
  props: Readonly<ComposedDatePickerProps>,
) => (
  <DatePickerState
    key={`${props.mode}-${props.initialDate?.getTime()}`}
    {...props}
  />
)

export const FieldDatePicker = (props: Readonly<ComposedDatePickerProps>) => {
  const id = useId()

  return (
    <Field>
      <FieldLabel htmlFor={id}>{fieldLabel}</FieldLabel>
      <ComposedDatePicker {...props} id={id} />
      <FieldDescription>The first day of the plan.</FieldDescription>
    </Field>
  )
}

export const InputDatePicker = ({
  defaultOpen,
  onOpenChange,
  onPick,
}: Readonly<ComposedDatePickerProps>) => {
  const [date, setDate] = useState<Date | undefined>()
  const [inputValue, setInputValue] = useState('')
  const [month, setMonth] = useState(sampleDate)

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target
    setInputValue(value)
    if (!value) {
      setDate(undefined)
      return
    }
    const parsed = parseDateValue(value)
    if (isValidDate(parsed)) {
      setDate(parsed)
      setMonth(parsed)
    }
  }

  const handleSelect = (value: Date | undefined) => {
    setDate(value)
    setInputValue(value ? toInputValue(value) : '')
    if (value) setMonth(value)
    onPick?.(value)
  }

  return (
    <Popover defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <InputGroup>
        <InputGroupInput
          aria-label={inputLabel}
          className="*:[input]:[&::-webkit-calendar-picker-indicator]:hidden *:[input]:[&::-webkit-calendar-picker-indicator]:appearance-none"
          onChange={handleInputChange}
          onClick={(event) => event.stopPropagation()}
          type="date"
          value={inputValue}
        />
        <InputGroupAddon>
          <PopoverTrigger
            aria-label={inputTriggerLabel}
            render={<Button size="icon-sm" variant="ghost" />}
          >
            <CalendarBlankIcon aria-hidden="true" />
          </PopoverTrigger>
        </InputGroupAddon>
      </InputGroup>
      <PopoverPopup
        align="start"
        alignOffset={-4}
        aria-label={popupLabels.single}
        sideOffset={8}
      >
        <Calendar
          mode="single"
          month={month}
          onMonthChange={setMonth}
          onSelect={handleSelect}
          selected={date}
          today={sampleToday}
        />
      </PopoverPopup>
    </Popover>
  )
}
