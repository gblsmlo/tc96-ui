'use client'

import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'
import type { CollectionSlotProps } from '@tc96/patterns/collection/parts'
import { Button } from '@tc96/primitives/button'
import { Text } from '@tc96/primitives/text'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import type { calendar1Definition } from '../calendar-1-definition'
import { calendarPeriods } from '../lib/calendar-options'
import { shiftCalendarAnchor } from '../lib/calendar-range'
import type { CalendarPartsOptions, CalendarPeriod } from '../types'

const isPeriod = (value: string): value is CalendarPeriod =>
  calendarPeriods.some((item) => item === value)

/** Today, the previous and next period and the title of the period on screen; reports through `options`, never as a state change. */
export function CalendarNavigation({
  options,
  texts,
}: CollectionSlotProps<typeof calendar1Definition, CalendarPartsOptions>) {
  const { anchor, formatters, onAnchorChange, period, today } = options
  return (
    <div className="flex min-w-0 items-center gap-2">
      <ToolbarButton
        onClick={() => onAnchorChange(today)}
        render={<Button type="button" variant="secondary" />}
      >
        {texts.today}
      </ToolbarButton>
      <ToolbarButton
        aria-label={texts.previous}
        onClick={() => onAnchorChange(shiftCalendarAnchor(anchor, period, -1))}
        render={<Button size="icon-sm" type="button" variant="ghost" />}
      >
        <CaretLeftIcon aria-hidden="true" />
      </ToolbarButton>
      <ToolbarButton
        aria-label={texts.next}
        onClick={() => onAnchorChange(shiftCalendarAnchor(anchor, period, 1))}
        render={<Button size="icon-sm" type="button" variant="ghost" />}
      >
        <CaretRightIcon aria-hidden="true" />
      </ToolbarButton>
      <Text
        aria-live="polite"
        className="min-w-0 first-letter:uppercase"
        render={<p />}
        size="sm"
        truncate
        weight="medium"
      >
        {formatters.periodTitle(anchor, period)}
      </Text>
    </div>
  )
}

/** Day, Week or Month; reports through `options`, never as a state change. */
export function CalendarPeriodSwitch({
  options,
  texts,
}: CollectionSlotProps<typeof calendar1Definition, CalendarPartsOptions>) {
  const { onPeriodChange, period } = options
  return (
    <ToggleGroup
      aria-label={texts.period}
      onValueChange={(next) => {
        const [value] = next as string[]
        if (value && isPeriod(value)) onPeriodChange(value)
      }}
      value={[period]}
    >
      {calendarPeriods.map((item) => (
        <ToggleGroupItem
          key={item}
          render={
            <Button
              size="sm"
              variant={item === period ? 'secondary' : 'ghost'}
            />
          }
          value={item}
        >
          {texts.periods[item]}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
