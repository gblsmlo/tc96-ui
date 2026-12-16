import type { DateRange, DropdownProps } from '@daypicker/react'
import { CalendarBlankIcon } from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import {
  addDays,
  addMonths,
  addYears,
  formatDate,
} from '@tc96/core/helpers/date'
import { Button } from '@tc96/primitives/button'
import { Calendar } from '@tc96/primitives/calendar'
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from '@tc96/primitives/combobox'
import { Field, FieldLabel } from '@tc96/primitives/field'
import { Popover, PopoverPopup, PopoverTrigger } from '@tc96/primitives/popover'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { Toggle } from '@tc96/primitives/toggle'
import { ToggleGroup } from '@tc96/primitives/toggle-group'
import { type ChangeEvent, type ComponentProps, useId, useState } from 'react'

type CalendarProps = ComponentProps<typeof Calendar>

export const PickerCanvas: Decorator = (Story) => (
  <div className="w-72">
    <Story />
  </div>
)

export const calendarToday = new Date(2026, 5, 19)

const locale = 'en-US'

type CalendarLook = Pick<
  CalendarProps,
  | 'captionLayout'
  | 'disabled'
  | 'numberOfMonths'
  | 'showOutsideDays'
  | 'showWeekNumber'
>

type ComposedCalendarProps = CalendarLook & Pick<CalendarProps, 'mode'>

const SingleCalendar = (look: Readonly<CalendarLook>) => {
  const [date, setDate] = useState<Date | undefined>(calendarToday)
  return (
    <Calendar
      {...look}
      defaultMonth={calendarToday}
      mode="single"
      onSelect={setDate}
      selected={date}
      today={calendarToday}
    />
  )
}

const MultipleCalendar = (look: Readonly<CalendarLook>) => {
  const [dates, setDates] = useState<Date[] | undefined>([
    addDays(calendarToday, -4),
    addDays(calendarToday, 2),
    addDays(calendarToday, 6),
    addDays(calendarToday, 8),
  ])
  return (
    <Calendar
      {...look}
      defaultMonth={calendarToday}
      mode="multiple"
      onSelect={setDates}
      selected={dates}
      today={calendarToday}
    />
  )
}

const RangeCalendar = (look: Readonly<CalendarLook>) => {
  const [range, setRange] = useState<DateRange | undefined>({
    from: calendarToday,
    to: addDays(calendarToday, 7),
  })
  return (
    <Calendar
      {...look}
      defaultMonth={calendarToday}
      mode="range"
      onSelect={setRange}
      selected={range}
      today={calendarToday}
    />
  )
}

export const ComposedCalendar = ({
  mode,
  ...look
}: Readonly<ComposedCalendarProps>) => {
  if (mode === 'multiple') return <MultipleCalendar {...look} />
  if (mode === 'range') return <RangeCalendar {...look} />
  return <SingleCalendar {...look} />
}

export const PresetsCalendar = () => {
  const today = calendarToday
  const presets = [
    { date: today, label: 'Today' },
    { date: addDays(today, -1), label: 'Yesterday' },
    { date: addDays(today, -7), label: 'Last week' },
    { date: addMonths(today, -1), label: 'Last month' },
    { date: addYears(today, -1), label: 'Last year' },
  ]
  const [month, setMonth] = useState(today)
  const [date, setDate] = useState<Date>(today)

  return (
    <div className="flex max-sm:flex-col">
      <div className="relative py-1 ps-1 max-sm:order-1 max-sm:border-t">
        <div className="flex h-full flex-col sm:border-e sm:pe-3">
          {presets.map((preset) => (
            <Button
              className="w-full justify-start"
              key={preset.label}
              onClick={() => {
                setDate(preset.date)
                setMonth(preset.date)
              }}
              size="sm"
              variant="ghost"
            >
              {preset.label}
            </Button>
          ))}
        </div>
      </div>
      <Calendar
        className="max-sm:pb-3 sm:ps-5"
        disabled={[{ after: today }]}
        mode="single"
        month={month}
        onMonthChange={setMonth}
        onSelect={(newDate) => {
          if (newDate) setDate(newDate)
        }}
        selected={date}
        today={today}
      />
    </div>
  )
}

export const PopoverRangeCalendar = ({
  defaultOpen,
}: {
  defaultOpen?: boolean
}) => {
  const [date, setDate] = useState<DateRange | undefined>()
  return (
    <Popover defaultOpen={defaultOpen}>
      <PopoverTrigger
        render={<Button className="w-full justify-start" variant="outline" />}
      >
        <CalendarBlankIcon aria-hidden="true" />
        {date?.from ? (
          date.to ? (
            <>
              {formatDate(date.from, 'date', { locale })} -{' '}
              {formatDate(date.to, 'date', { locale })}
            </>
          ) : (
            formatDate(date.from, 'date', { locale })
          )
        ) : (
          <span>Pick a date range</span>
        )}
      </PopoverTrigger>
      <PopoverPopup aria-label="Choose a date range">
        <Calendar
          defaultMonth={date?.from ?? calendarToday}
          mode="range"
          onSelect={setDate}
          selected={date}
          today={calendarToday}
        />
      </PopoverPopup>
    </Popover>
  )
}

const timeSlots = [
  { available: false, time: '09:00' },
  { available: false, time: '09:30' },
  { available: true, time: '10:00' },
  { available: true, time: '10:30' },
  { available: true, time: '11:00' },
  { available: true, time: '11:30' },
  { available: false, time: '12:00' },
  { available: true, time: '12:30' },
  { available: true, time: '13:00' },
  { available: true, time: '13:30' },
  { available: true, time: '14:00' },
  { available: false, time: '14:30' },
  { available: false, time: '15:00' },
  { available: true, time: '15:30' },
  { available: true, time: '16:00' },
  { available: true, time: '16:30' },
  { available: true, time: '17:00' },
  { available: true, time: '17:30' },
]

export const AppointmentPicker = () => {
  const today = calendarToday
  const [date, setDate] = useState<Date>(today)
  const [time, setTime] = useState<string | null>(null)

  return (
    <div className="flex max-sm:flex-col">
      <Calendar
        className="max-sm:pb-3 sm:pe-5"
        defaultMonth={today}
        disabled={[{ before: today }]}
        mode="single"
        onSelect={(newDate) => {
          if (newDate) {
            setDate(newDate)
            setTime(null)
          }
        }}
        selected={date}
        today={today}
      />
      <div className="relative w-full max-sm:h-48 sm:w-40">
        <div className="absolute inset-0 max-sm:border-t">
          <ScrollArea
            className="h-full sm:border-s"
            overscrollContain
            scrollbarGutter
            scrollFade
          >
            <div className="flex flex-col gap-3 py-3 sm:pt-0 sm:pb-2">
              <div className="flex shrink-0 items-center font-medium text-sm sm:h-8 sm:px-5">
                {formatDate(date, 'dayFull', { locale })}
              </div>
              <ToggleGroup
                className="grid w-full gap-1.5 max-sm:grid-cols-2 sm:px-5"
                onValueChange={(values) => setTime(values[0] || null)}
                value={time ? [time] : []}
              >
                {timeSlots.map(({ time: timeSlot, available }) => (
                  <Toggle
                    disabled={!available}
                    key={timeSlot}
                    size="sm"
                    value={timeSlot}
                    variant="outline"
                  >
                    {timeSlot}
                  </Toggle>
                ))}
              </ToggleGroup>
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  )
}

interface DropdownItem {
  disabled?: boolean
  label: string
  value: string
}

const CalendarDropdown = ({
  'aria-label': ariaLabel,
  onChange,
  options,
  value,
}: DropdownProps) => {
  const items: DropdownItem[] =
    options?.map((option) => ({
      disabled: option.disabled,
      label: option.label,
      value: option.value.toString(),
    })) ?? []
  const selectedItem = items.find((item) => item.value === value?.toString())

  const handleValueChange = (newValue: DropdownItem | null) => {
    if (onChange && newValue) {
      onChange({
        target: { value: newValue.value },
      } as ChangeEvent<HTMLSelectElement>)
    }
  }

  return (
    <Combobox
      aria-label={ariaLabel}
      autoHighlight
      items={items}
      onValueChange={handleValueChange}
      value={selectedItem}
    >
      <ComboboxInput
        className="**:[input]:w-0 **:[input]:flex-1"
        onFocus={(event) => event.currentTarget.select()}
      />
      <ComboboxPopup aria-label={ariaLabel}>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item: DropdownItem) => (
            <ComboboxItem
              disabled={item.disabled}
              key={item.value}
              value={item}
            >
              {item.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  )
}

export const FieldDatePicker = ({ defaultOpen }: { defaultOpen?: boolean }) => {
  const [date, setDate] = useState<Date | undefined>()
  const id = useId()

  return (
    <Field>
      <FieldLabel htmlFor={id}>Start date</FieldLabel>
      <Popover defaultOpen={defaultOpen}>
        <PopoverTrigger
          id={id}
          render={<Button className="w-full justify-start" variant="outline" />}
        >
          <CalendarBlankIcon aria-hidden="true" />
          {date ? formatDate(date, 'dateLong', { locale }) : 'Pick a date'}
        </PopoverTrigger>
        <PopoverPopup aria-label="Choose a start date">
          <Calendar
            captionLayout="dropdown"
            components={{ Dropdown: CalendarDropdown }}
            defaultMonth={date ?? calendarToday}
            endMonth={calendarToday}
            mode="single"
            onSelect={setDate}
            selected={date}
            startMonth={new Date(1900, 0)}
            today={calendarToday}
          />
        </PopoverPopup>
      </Popover>
    </Field>
  )
}
