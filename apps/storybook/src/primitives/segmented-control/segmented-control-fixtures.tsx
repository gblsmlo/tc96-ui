import {
  CalendarBlankIcon,
  CalendarDotsIcon,
  CalendarIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import {
  RadioGroupPrimitive,
  RadioPrimitive,
} from '@tc96/primitives/radio-group'
import {
  SegmentedControl,
  SegmentedControlItem,
  type SegmentedControlProps,
  type SegmentedControlSize,
} from '@tc96/primitives/segmented-control'
import { TogglePrimitive } from '@tc96/primitives/toggle'
import { ToggleGroupPrimitive } from '@tc96/primitives/toggle-group'
import {
  type ComponentProps,
  type FormEvent,
  type ReactElement,
  useState,
} from 'react'

export const segmentedControlArgs = { 'aria-label': 'Range' }

export const segmentedControlSizes = [
  'sm',
  'default',
  'lg',
] as const satisfies readonly SegmentedControlSize[]

const ranges = [
  { icon: CalendarBlankIcon, label: 'Day', value: 'day' },
  { icon: CalendarIcon, label: 'Week', value: 'week' },
  { icon: CalendarDotsIcon, label: 'Month', value: 'month' },
] as const

type RangeValue = (typeof ranges)[number]['value']

type ElementName = 'radio' | 'link' | 'toggle'

export type ValueChangeArgs = { onValueChange?: (value: unknown) => void }

type ComposedSegmentedControlProps = Omit<
  SegmentedControlProps,
  'children' | 'render'
> &
  ValueChangeArgs & {
    disabledItem?: boolean
    element?: ElementName
    icon?: boolean
    text?: boolean
    value?: RangeValue | 'none'
  }

interface ItemState {
  active: boolean
  disabled: boolean
  value: RangeValue
}

const itemRender = (
  element: ElementName,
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
  element: ElementName,
  selected: RangeValue | undefined,
  onValueChange: ValueChangeArgs['onValueChange'],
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
  disabledItem = false,
  element = 'radio',
  icon,
  onValueChange,
  text = true,
  value = 'week',
  ...props
}: Readonly<ComposedSegmentedControlProps>) => {
  const selected = value === 'none' ? undefined : value

  return (
    <SegmentedControl
      {...props}
      key={`${element}-${value}`}
      render={rootRender(element, selected, onValueChange)}
    >
      {ranges.map(({ icon: Icon, label, value: itemValue }) => (
        <SegmentedControlItem
          aria-label={text ? undefined : label}
          key={itemValue}
          render={itemRender(element, {
            active: itemValue === selected,
            disabled: disabledItem && itemValue === 'month',
            value: itemValue,
          })}
        >
          {icon || !text ? <Icon aria-hidden="true" /> : null}
          {text ? label : null}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}

export const SegmentedControlSizeColumn = (
  props: ComposedSegmentedControlProps,
) => (
  <div className="flex flex-col items-center gap-3">
    {segmentedControlSizes.map((size) => (
      <ComposedSegmentedControl
        {...props}
        aria-label={size}
        key={size}
        size={size}
      />
    ))}
  </div>
)

export const ItemWithItsOwnSize = (props: SegmentedControlProps) => (
  <SegmentedControl {...props}>
    <SegmentedControlItem>Day</SegmentedControlItem>
    <SegmentedControlItem size="lg">Week</SegmentedControlItem>
  </SegmentedControl>
)

export type FormArgs = { onSubmit?: (value: unknown) => void }

export const ButtonItemsInForm = ({
  onSubmit,
  ...props
}: Omit<SegmentedControlProps, 'onSubmit'> & FormArgs) => (
  <form
    onSubmit={(event: FormEvent) => {
      event.preventDefault()
      onSubmit?.(null)
    }}
  >
    <SegmentedControl {...props}>
      <SegmentedControlItem>Day</SegmentedControlItem>
      <SegmentedControlItem>Week</SegmentedControlItem>
    </SegmentedControl>
  </form>
)

export const RadioItemsInForm = ({
  onSubmit,
  ...props
}: Omit<SegmentedControlProps, 'onSubmit'> & FormArgs) => (
  <form
    className="flex items-center gap-3"
    onSubmit={(event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      onSubmit?.(new FormData(event.currentTarget).get('range'))
    }}
  >
    <SegmentedControl
      {...props}
      render={<RadioGroupPrimitive defaultValue="week" name="range" />}
    >
      {ranges.map(({ label, value }) => (
        <SegmentedControlItem
          key={value}
          render={<RadioPrimitive.Root value={value} />}
        >
          {label}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
    <Button type="submit">Apply</Button>
  </form>
)

export const SegmentedControlWithRenamableItem = (
  props: SegmentedControlProps,
) => {
  const [label, setLabel] = useState('Week')
  return (
    <div className="flex items-center gap-3">
      <SegmentedControl
        {...props}
        render={<RadioGroupPrimitive defaultValue="week" />}
      >
        <SegmentedControlItem render={<RadioPrimitive.Root value="day" />}>
          Day
        </SegmentedControlItem>
        <SegmentedControlItem render={<RadioPrimitive.Root value="week" />}>
          {label}
        </SegmentedControlItem>
      </SegmentedControl>
      <Button onClick={() => setLabel('Working week')}>Rename week</Button>
    </div>
  )
}
