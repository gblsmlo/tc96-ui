import type { ArgTypes } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import { Label } from '@tc96/primitives/label'
import { Switch, type SwitchPrimitive } from '@tc96/primitives/switch'
import { type FormEvent, useId } from 'react'

type SwitchProps = SwitchPrimitive.Root.Props

export const smallSwitchClassName =
  '[--thumb-size:--spacing(4)] sm:[--thumb-size:--spacing(3)]'

export const switchControls = {
  include: ['defaultChecked', 'disabled', 'readOnly', 'aria-invalid'],
}

export const switchArgTypes = {
  'aria-invalid': { control: 'boolean' },
} satisfies Partial<ArgTypes<SwitchProps>>

const label = 'Email notifications'
const description = 'Get an email when someone mentions you.'

export const LabeledSwitch = (props: SwitchProps) => (
  <Label>
    <Switch {...props} />
    {label}
  </Label>
)

export const SwitchPlayground = (props: SwitchProps) => (
  <LabeledSwitch key={String(props.defaultChecked)} {...props} />
)

export const SwitchWithDescription = (props: SwitchProps) => {
  const id = useId()
  const descriptionId = `${id}-description`
  return (
    <div className="flex max-w-xs items-start gap-2">
      <Switch aria-describedby={descriptionId} id={id} {...props} />
      <div className="flex flex-col gap-1">
        <Label htmlFor={id}>{label}</Label>
        <p className="text-muted-foreground text-xs" id={descriptionId}>
          {description}
        </p>
      </div>
    </div>
  )
}

export const SwitchAtEnd = (props: SwitchProps) => {
  const id = useId()
  const descriptionId = `${id}-description`
  return (
    <div className="flex w-80 items-start justify-between gap-6">
      <div className="flex flex-col gap-1">
        <Label htmlFor={id}>{label}</Label>
        <p className="text-muted-foreground text-xs" id={descriptionId}>
          {description}
        </p>
      </div>
      <Switch aria-describedby={descriptionId} id={id} {...props} />
    </div>
  )
}

export const SwitchCard = (props: SwitchProps) => (
  <Label className="flex w-80 items-start justify-between gap-6 rounded-lg border p-3 has-data-checked:bg-accent/50">
    <span className="flex flex-col gap-1">
      {label}
      <span className="font-normal text-muted-foreground text-xs">
        {description}
      </span>
    </span>
    <Switch {...props} />
  </Label>
)

export const SwitchInField = (props: SwitchProps) => (
  <Field name="notifications">
    <FieldLabel>
      <Switch {...props} />
      {label}
    </FieldLabel>
    <FieldDescription>{description}</FieldDescription>
    <FieldError match="valueMissing">
      Turn on email notifications to continue.
    </FieldError>
  </Field>
)

export const SwitchInRightToLeft = (props: SwitchProps) => (
  <div dir="rtl">
    <LabeledSwitch {...props} />
  </div>
)

export const SwitchSizeRow = (props: SwitchProps) => (
  <div className="flex items-center gap-4">
    <Switch {...props} aria-label="Default" />
    <Switch {...props} aria-label="Small" className={smallSwitchClassName} />
  </div>
)

export const SwitchBeforeNeighbour = (props: SwitchProps) => (
  <div className="flex items-center gap-3">
    <LabeledSwitch {...props} />
    <Button variant="outline">Next</Button>
  </div>
)

export type FormArgs = { onSubmit?: (value: unknown) => void }

export const RequiredSwitchForm = ({
  onSubmit,
  ...props
}: SwitchProps & FormArgs) => (
  <Form
    className="flex flex-col items-start gap-4"
    onSubmit={(event: FormEvent) => {
      event.preventDefault()
      onSubmit?.(null)
    }}
  >
    <SwitchInField {...props} required />
    <Button type="submit">Save</Button>
  </Form>
)

export const SwitchValueForm = ({
  onSubmit,
  ...props
}: SwitchProps & FormArgs) => (
  <Form
    className="flex flex-col items-start gap-4"
    onSubmit={(event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      onSubmit?.(new FormData(event.currentTarget).get('notifications'))
    }}
  >
    <LabeledSwitch
      {...props}
      name="notifications"
      uncheckedValue="no"
      value="yes"
    />
    <Button type="submit">Save</Button>
  </Form>
)
