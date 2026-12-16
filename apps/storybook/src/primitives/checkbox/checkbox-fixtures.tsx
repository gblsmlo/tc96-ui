import { Button } from '@tc96/primitives/button'
import { Checkbox } from '@tc96/primitives/checkbox'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import { Label } from '@tc96/primitives/label'
import { type ComponentProps, type ReactNode, useId } from 'react'

export type CheckboxProps = ComponentProps<typeof Checkbox>

export type CheckboxStoryArgs = CheckboxProps & {
  description?: string
  onSubmit?: (values: Record<string, FormDataEntryValue>) => void
}

export const checkboxLabel = 'Send me product updates'

export const checkboxArgs = { name: 'updates' }

export const LabeledCheckbox = ({
  description,
  onSubmit: _onSubmit,
  ...props
}: CheckboxStoryArgs) => {
  const id = useId()
  const descriptionId = `${id}-description`
  return (
    <div className="flex max-w-xs items-start gap-2">
      <Checkbox
        aria-describedby={description ? descriptionId : undefined}
        id={id}
        {...props}
      />
      <div className="flex flex-col gap-1">
        <Label htmlFor={id}>{checkboxLabel}</Label>
        {description ? (
          <p className="text-muted-foreground text-xs" id={descriptionId}>
            {description}
          </p>
        ) : null}
      </div>
    </div>
  )
}

export const CheckboxInField = (props: CheckboxProps) => (
  <Field name={props.name}>
    <FieldLabel>
      <Checkbox {...props} />
      {checkboxLabel}
    </FieldLabel>
    <FieldDescription>We send one email a month.</FieldDescription>
    <FieldError match="valueMissing">Check the box to continue.</FieldError>
  </Field>
)

export const CheckboxBeforeNeighbour = (props: CheckboxStoryArgs) => (
  <div className="flex items-center gap-4">
    <LabeledCheckbox {...props} />
    <Button variant="outline">Next</Button>
  </div>
)

export const CheckboxForm = ({
  children,
  onSubmit,
}: {
  children: ReactNode
  onSubmit?: CheckboxStoryArgs['onSubmit']
}) => (
  <Form
    className="flex flex-col items-start gap-4"
    onSubmit={(event) => {
      event.preventDefault()
      onSubmit?.(Object.fromEntries(new FormData(event.currentTarget)))
    }}
  >
    {children}
    <Button type="submit">Submit</Button>
  </Form>
)
