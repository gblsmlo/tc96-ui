import {
  RadioGroupPrimitive,
  RadioPrimitive,
} from '@tc96/primitives/radio-group'
import {
  SegmentedControl,
  SegmentedControlItem,
  type SegmentedControlSize,
} from '@tc96/primitives/segmented-control'
import { TogglePrimitive } from '@tc96/primitives/toggle'
import { ToggleGroupPrimitive } from '@tc96/primitives/toggle-group'
import type { ComponentProps, ReactElement } from 'react'
import {
  disabledRange,
  type RangeSelection,
  type RangeValue,
  ranges,
  type SegmentedControlElementName,
} from './segmented-control-variants.ts'

export interface ValueChangeProps {
  onValueChange?: (value: unknown) => void
}

interface SegmentedControlControls {
  dayLabel?: string
  disabledItem?: boolean
  element?: SegmentedControlElementName
  icon?: boolean
  monthLabel?: string
  size?: SegmentedControlSize
  value?: RangeSelection
  weekLabel?: string
}

interface ItemState {
  active: boolean
  disabled: boolean
  value: RangeValue
}

const itemRender = (
  element: SegmentedControlElementName,
  { active, disabled, value }: ItemState,
): ComponentProps<typeof SegmentedControlItem>['render'] => {
  if (element === 'radio') {
    return <RadioPrimitive.Root disabled={disabled} value={value} />
  }
  if (element === 'toggle') {
    return <TogglePrimitive disabled={disabled} value={value} />
  }
  return (props) => (
    <a
      {...props}
      aria-current={active ? 'page' : undefined}
      href={`#${value}`}
    />
  )
}

const rootRender = (
  element: SegmentedControlElementName,
  selected: RangeValue | undefined,
  onValueChange: ValueChangeProps['onValueChange'],
): ReactElement => {
  if (element === 'radio') {
    return (
      <RadioGroupPrimitive
        defaultValue={selected}
        onValueChange={(value) => onValueChange?.(value)}
      />
    )
  }
  if (element === 'toggle') {
    return (
      <ToggleGroupPrimitive
        defaultValue={selected ? [selected] : []}
        onValueChange={(value) => onValueChange?.(value)}
      />
    )
  }
  return <nav />
}

export const ComposedSegmentedControl = ({
  dayLabel = 'Day',
  disabledItem = false,
  element = 'radio',
  icon,
  monthLabel = 'Month',
  onValueChange,
  size,
  value = 'week',
  weekLabel = 'Week',
}: Readonly<SegmentedControlControls & ValueChangeProps>) => {
  const labels: Record<RangeValue, string> = {
    day: dayLabel,
    month: monthLabel,
    week: weekLabel,
  }
  const selected = value === 'none' ? undefined : value

  return (
    <SegmentedControl
      aria-label="Range"
      key={`${element}-${value}`}
      render={rootRender(element, selected, onValueChange)}
      size={size}
    >
      {ranges.map(({ icon: Icon, label: name, value: itemValue }) => {
        const text = labels[itemValue]
        return (
          <SegmentedControlItem
            aria-label={text ? undefined : name}
            key={itemValue}
            render={itemRender(element, {
              active: itemValue === selected,
              disabled: disabledItem && itemValue === disabledRange,
              value: itemValue,
            })}
          >
            {icon || !text ? <Icon aria-hidden="true" /> : null}
            {text}
          </SegmentedControlItem>
        )
      })}
    </SegmentedControl>
  )
}
