import { Checkbox } from '@tc96/primitives/checkbox'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@tc96/primitives/field'
import { Label } from '@tc96/primitives/label'
import { useId } from 'react'
import { onCheckedChange } from './checkbox-fixtures.tsx'

export interface CheckboxControls {
  checked: boolean
  description: string
  disabled: boolean
  indeterminate: boolean
  invalid: boolean
  label: string
}

export const checkboxControlArgs: CheckboxControls = {
  checked: false,
  description: '',
  disabled: false,
  indeterminate: false,
  invalid: false,
  label: 'Label text',
}

interface ComposedCheckboxProps extends CheckboxControls {
  onCheckedChange?: (checked: boolean) => void
}

interface FieldCheckboxProps {
  required?: boolean
}

export const ComposedCheckbox = ({
  checked,
  description,
  disabled,
  indeterminate,
  invalid,
  label,
  onCheckedChange,
}: Readonly<ComposedCheckboxProps>) => {
  const id = useId()
  const descriptionId = `${id}-description`
  return (
    <div className="flex max-w-xs items-start gap-2">
      <Checkbox
        aria-describedby={description ? descriptionId : undefined}
        aria-invalid={invalid || undefined}
        defaultChecked={checked}
        disabled={disabled}
        id={id}
        indeterminate={indeterminate}
        onCheckedChange={onCheckedChange}
      />
      <div className="flex flex-col gap-1">
        <Label htmlFor={id}>{label}</Label>
        {description ? (
          <p className="text-muted-foreground text-xs" id={descriptionId}>
            {description}
          </p>
        ) : null}
      </div>
    </div>
  )
}

export const DescribedCheckbox = () => (
  <ComposedCheckbox
    {...checkboxControlArgs}
    description="Describe what checking the box does."
    onCheckedChange={onCheckedChange}
  />
)

export const InvalidCheckbox = () => (
  <ComposedCheckbox
    {...checkboxControlArgs}
    description="Check the box to continue."
    invalid
    onCheckedChange={onCheckedChange}
  />
)

export const AriaLabelCheckbox = () => <Checkbox aria-label="Select item" />

export const FieldCheckbox = ({
  required = false,
}: Readonly<FieldCheckboxProps>) => (
  <Field name="option">
    <FieldLabel>
      <Checkbox required={required} />
      Label text
    </FieldLabel>
    <FieldDescription>Describe what checking the box does.</FieldDescription>
    <FieldError match="valueMissing">Check the box to continue.</FieldError>
  </Field>
)
