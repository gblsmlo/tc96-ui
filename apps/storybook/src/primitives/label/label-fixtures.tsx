import { Checkbox } from '@tc96/primitives/checkbox'
import { Input } from '@tc96/primitives/input'
import { Label } from '@tc96/primitives/label'
import { Radio, RadioGroup } from '@tc96/primitives/radio-group'
import { Switch } from '@tc96/primitives/switch'
import { type ComponentProps, type ComponentType, useId } from 'react'

type LabelProps = ComponentProps<typeof Label>

export const labelArgs = { children: 'Email' }

export const LabelCanvas = (Story: ComponentType) => (
  <div className="w-80 max-w-full">
    <Story />
  </div>
)

export const LabeledInput = (props: LabelProps) => {
  const id = useId()
  return (
    <div className="flex flex-col items-start gap-2">
      <Label {...props} htmlFor={id} />
      <Input id={id} type="email" />
    </div>
  )
}

export const LabelAroundCheckbox = ({ children, ...props }: LabelProps) => (
  <Label {...props}>
    <Checkbox />
    {children}
  </Label>
)

export const LabelBesideSwitch = (props: LabelProps) => {
  const id = useId()
  return (
    <div className="flex items-center justify-between gap-4">
      <Label {...props} htmlFor={id} />
      <Switch id={id} />
    </div>
  )
}

export const CaptionedRadioGroup = (props: LabelProps) => {
  const id = useId()
  return (
    <div className="flex flex-col gap-3">
      <Label {...props} id={id} render={<span />} />
      <RadioGroup aria-labelledby={id} defaultValue="daily">
        <Label>
          <Radio value="daily" />
          Daily
        </Label>
        <Label>
          <Radio value="weekly" />
          Weekly
        </Label>
      </RadioGroup>
    </div>
  )
}
