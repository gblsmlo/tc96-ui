import { SunDimIcon, SunIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Field, FieldLabel } from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@tc96/primitives/number-field'
import { Slider, type SliderProps, SliderValue } from '@tc96/primitives/slider'
import { type ComponentType, useId, useState } from 'react'

export const sliderArgs = { defaultValue: 50 }

export const rangeValue = [25, 75]

export const rangeThumbLabel = (index: number) =>
  index === 0 ? 'Minimum' : 'Maximum'

export const SliderCanvas = (Story: ComponentType) => (
  <div className="w-64 max-w-full">
    <Story />
  </div>
)

const Header = ({ hideValue }: { hideValue?: boolean }) => (
  <div className="mb-2 flex items-center justify-between gap-1">
    <FieldLabel>Opacity</FieldLabel>
    {hideValue ? null : <SliderValue />}
  </div>
)

export const ComposedSlider = (props: SliderProps) => (
  <Field>
    <Slider {...props}>
      <Header />
    </Slider>
  </Field>
)

export const SliderWithoutValue = (props: SliderProps) => (
  <Field>
    <Slider {...props}>
      <Header hideValue />
    </Slider>
  </Field>
)

export const TrackOnlySlider = (props: SliderProps) => (
  <Slider {...props} getAriaLabel={() => 'Opacity'} />
)

export const IconSlider = (props: SliderProps) => (
  <Field>
    <Slider
      {...props}
      className="grid grid-cols-[auto_1fr_auto] items-center gap-x-2"
    >
      <div className="col-span-3">
        <Header />
      </div>
      <SunDimIcon aria-hidden="true" className="size-4 shrink-0" />
      <SunIcon aria-hidden="true" className="order-1 size-4 shrink-0" />
    </Slider>
  </Field>
)

export const ScaleSlider = (props: SliderProps) => (
  <Field>
    <Slider {...props}>
      <Header />
    </Slider>
    <div
      aria-hidden="true"
      className="flex w-full items-center justify-between px-2.5 font-medium text-muted-foreground text-xs sm:px-2"
    >
      {['0', '25', '50', '75', '100'].map((mark) => (
        <span className="flex w-0 justify-center" key={mark}>
          {mark}
        </span>
      ))}
    </div>
  </Field>
)

export const SliderWithInput = ({
  defaultValue: _defaultValue,
  onValueChange,
  ...props
}: SliderProps) => {
  const labelId = useId()
  const [value, setValue] = useState(sliderArgs.defaultValue)

  return (
    <div className="flex flex-col gap-2">
      <div className="font-medium text-base/4.5 sm:text-sm/4" id={labelId}>
        Opacity
      </div>
      <div className="flex items-center gap-4">
        <Slider
          {...props}
          aria-labelledby={labelId}
          className="flex-1"
          onValueChange={(next, details) => {
            setValue(typeof next === 'number' ? next : (next[0] ?? 0))
            onValueChange?.(next, details)
          }}
          value={value}
        />
        <NumberField
          className="w-16"
          max={100}
          min={0}
          onValueChange={(next) => setValue(next ?? 0)}
          size="sm"
          value={value}
        >
          <NumberFieldGroup>
            <NumberFieldInput aria-labelledby={labelId} />
          </NumberFieldGroup>
        </NumberField>
      </div>
    </div>
  )
}

export const ControlledSlider = ({
  defaultValue: _defaultValue,
  ...props
}: SliderProps) => {
  const [value, setValue] = useState(20)

  return (
    <div className="flex flex-col items-start gap-4">
      <TrackOnlySlider {...props} value={value} />
      <Button onClick={() => setValue(80)} variant="outline">
        Set to 80
      </Button>
    </div>
  )
}

export const SliderBeforeNeighbour = (props: SliderProps) => (
  <div className="flex flex-col items-start gap-3">
    <ComposedSlider {...props} />
    <Button variant="outline">Next</Button>
  </div>
)

export type SliderFormArgs = { onSave?: (values: string[]) => void }

export const SliderForm = ({
  onSave,
  ...props
}: SliderProps & SliderFormArgs) => (
  <Form
    className="flex flex-col items-start gap-4"
    onSubmit={(event) => {
      event.preventDefault()
      onSave?.(new FormData(event.currentTarget).getAll('opacity').map(String))
    }}
  >
    <ComposedSlider {...props} name="opacity" />
    <Button type="submit">Save</Button>
  </Form>
)
