import { Button } from '@tc96/primitives/button'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import { Label } from '@tc96/primitives/label'
import { Textarea, type TextareaProps } from '@tc96/primitives/textarea'
import { type ComponentType, useId } from 'react'

export const textareaArgs = {
  'aria-label': 'Message',
  placeholder: 'Type your message here',
}

export const textareaSizes = [
  'sm',
  'default',
  'lg',
] as const satisfies ReadonlyArray<TextareaProps['size']>

export const TextareaCanvas = (Story: ComponentType) => (
  <div className="w-80 max-w-full">
    <Story />
  </div>
)

export const LabeledTextarea = (props: TextareaProps) => {
  const id = useId()
  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor={id}>Message</Label>
      <Textarea {...props} id={id} />
    </div>
  )
}

export const TextareaInField = (props: TextareaProps) => (
  <Field name="message">
    <FieldLabel>Message</FieldLabel>
    <Textarea {...props} />
    <FieldDescription>Say what you expected to happen.</FieldDescription>
  </Field>
)

export const InvalidTextarea = (props: TextareaProps) => {
  const errorId = useId()
  return (
    <div className="flex flex-col gap-2">
      <Textarea {...props} aria-describedby={errorId} />
      <p className="text-destructive-foreground text-sm" id={errorId}>
        Please describe the problem.
      </p>
    </div>
  )
}

export const TextareaWithButton = (props: TextareaProps) => (
  <div className="flex flex-col items-end gap-2">
    <Textarea {...props} />
    <Button type="button">Send</Button>
  </div>
)

export type SupportFormArgs = {
  onSend?: (message: FormDataEntryValue | null) => void
}

export const SupportForm = ({
  onSend,
  ...props
}: TextareaProps & SupportFormArgs) => (
  <Form
    className="flex w-full flex-col gap-4"
    onSubmit={(event) => {
      event.preventDefault()
      onSend?.(new FormData(event.currentTarget).get('message'))
    }}
  >
    <Field name="message">
      <FieldLabel>Message</FieldLabel>
      <Textarea {...props} required />
      <FieldError>Please describe the problem.</FieldError>
    </Field>
    <Button type="submit">Send message</Button>
  </Form>
)

export const TextareaBeforeNeighbour = (props: TextareaProps) => (
  <div className="flex flex-col items-start gap-3">
    <Textarea {...props} />
    <Button variant="outline">Next</Button>
  </div>
)

export const DisabledFieldBeforeNeighbour = (props: TextareaProps) => (
  <div className="flex flex-col items-start gap-3">
    <Field disabled>
      <FieldLabel>Message</FieldLabel>
      <Textarea {...props} />
    </Field>
    <Button variant="outline">Next</Button>
  </div>
)

export const TextareaInBlurField = (props: TextareaProps) => (
  <Field validationMode="onBlur">
    <FieldLabel>Message</FieldLabel>
    <Textarea {...props} />
  </Field>
)

export const TextareaSizeColumn = (props: TextareaProps) => (
  <div className="flex flex-col gap-3">
    {textareaSizes.map((size) => (
      <Textarea {...props} aria-label={size} key={size} size={size} />
    ))}
  </div>
)

export const TextareaBesideDefault = ({
  'aria-label': label,
  className,
  rows,
  size,
  style,
  ...props
}: TextareaProps) => (
  <div className="flex flex-col gap-3">
    <Textarea {...props} aria-label="Reference" />
    <Textarea
      {...props}
      aria-label={label}
      className={className}
      rows={rows}
      size={size}
      style={style}
    />
  </div>
)
