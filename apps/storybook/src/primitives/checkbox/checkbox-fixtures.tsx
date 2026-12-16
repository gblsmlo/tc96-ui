import { Checkbox } from '@tc96/primitives/checkbox'
import { Label } from '@tc96/primitives/label'
import type { ComponentProps, FormEvent } from 'react'
import { fn } from 'storybook/test'

export const onCheckedChange = fn()
export const onSubmit = fn()

export const checkboxArgs = { onCheckedChange }

export const resetCheckboxMocks = () => {
  onCheckedChange.mockClear()
  onSubmit.mockClear()
}

export const renderLabelledCheckbox = (
  args: ComponentProps<typeof Checkbox>,
) => (
  <Label>
    <Checkbox {...args} />
    Label text
  </Label>
)

export const formValues = (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault()
  const data = new FormData(event.currentTarget)
  return { newsletter: data.get('newsletter') }
}
