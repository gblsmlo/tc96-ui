import { Button } from '@tc96/primitives/button'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldItem,
  FieldLabel,
} from '@tc96/primitives/field'
import { Fieldset, FieldsetLegend } from '@tc96/primitives/fieldset'
import { Form } from '@tc96/primitives/form'
import { Label } from '@tc96/primitives/label'
import {
  Radio,
  RadioGroup,
  type RadioGroupPrimitive,
} from '@tc96/primitives/radio-group'
import { type FormEvent, useId } from 'react'

type RadioGroupProps = RadioGroupPrimitive.Props

export const radioGroupArgs = { defaultValue: 'next' }

const frameworks = [
  {
    description: 'React with server rendering and file-based routes.',
    label: 'Next.js',
    value: 'next',
  },
  {
    description: 'A dev server and bundler for single-page apps.',
    label: 'Vite',
    value: 'vite',
  },
  {
    description: 'Content sites that ship little JavaScript.',
    label: 'Astro',
    value: 'astro',
  },
]

const captionClassName =
  'font-medium text-base/4.5 text-foreground sm:text-sm/4'

const requiredMessage = 'Choose a framework to continue.'

type ComposedRadioGroupProps = RadioGroupProps & {
  description?: boolean
  disabledItem?: boolean
  invalid?: boolean
}

export const ComposedRadioGroup = ({
  description,
  disabledItem,
  invalid,
  ...props
}: Readonly<ComposedRadioGroupProps>) => {
  const id = useId()
  const captionId = `${id}-caption`
  const errorId = `${id}-error`
  return (
    <div className="flex max-w-xs flex-col gap-3">
      <div className={captionClassName} id={captionId}>
        Framework
      </div>
      <RadioGroup
        aria-describedby={invalid ? errorId : undefined}
        aria-labelledby={captionId}
        key={String(props.defaultValue)}
        {...props}
      >
        {frameworks.map((option) => {
          const radio = (
            <Radio
              aria-describedby={
                description ? `${id}-${option.value}-description` : undefined
              }
              aria-invalid={invalid || undefined}
              disabled={disabledItem && option.value === 'vite'}
              id={description ? `${id}-${option.value}` : undefined}
              value={option.value}
            />
          )
          if (!description) {
            return (
              <Label key={option.value}>
                {radio}
                {option.label}
              </Label>
            )
          }
          return (
            <div className="flex items-start gap-2" key={option.value}>
              {radio}
              <div className="flex flex-col gap-1">
                <Label htmlFor={`${id}-${option.value}`}>{option.label}</Label>
                <p
                  className="text-muted-foreground text-xs"
                  id={`${id}-${option.value}-description`}
                >
                  {option.description}
                </p>
              </div>
            </div>
          )
        })}
      </RadioGroup>
      {invalid ? (
        <p className="text-destructive-foreground text-xs" id={errorId}>
          {requiredMessage}
        </p>
      ) : null}
    </div>
  )
}

export const CardRadioGroup = (props: RadioGroupProps) => {
  const captionId = useId()
  return (
    <div className="flex w-80 flex-col gap-3">
      <div className={captionClassName} id={captionId}>
        Framework
      </div>
      <RadioGroup aria-labelledby={captionId} {...props}>
        {frameworks.map((option) => (
          <Label
            className="flex items-start gap-3 rounded-lg border p-3 has-data-checked:bg-accent/50"
            key={option.value}
          >
            <Radio value={option.value} />
            <span className="flex flex-col gap-1">
              {option.label}
              <span className="font-normal text-muted-foreground text-xs">
                {option.description}
              </span>
            </span>
          </Label>
        ))}
      </RadioGroup>
    </div>
  )
}

export const FieldRadioGroup = (props: RadioGroupProps) => (
  <Field name="framework" render={<Fieldset />}>
    <FieldsetLegend>Framework</FieldsetLegend>
    <RadioGroup {...props}>
      {frameworks.map((option) => (
        <FieldItem key={option.value}>
          <FieldLabel>
            <Radio value={option.value} />
            {option.label}
          </FieldLabel>
        </FieldItem>
      ))}
    </RadioGroup>
    <FieldDescription>
      Pick the framework the project starts on.
    </FieldDescription>
    <FieldError match="valueMissing">{requiredMessage}</FieldError>
  </Field>
)

export const RadioGroupBeforeNeighbour = (props: ComposedRadioGroupProps) => (
  <div className="flex flex-col items-start gap-4">
    <ComposedRadioGroup {...props} />
    <Button variant="outline">Next step</Button>
  </div>
)

export type FormArgs = { onSubmit?: (value: unknown) => void }

type FormProps = Omit<RadioGroupProps, 'onSubmit'> & FormArgs

const submitTo =
  (onSubmit: FormArgs['onSubmit']) => (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit?.(new FormData(event.currentTarget).get('framework'))
  }

export const RequiredRadioGroupForm = ({ onSubmit, ...props }: FormProps) => (
  <Form
    className="flex flex-col items-start gap-4"
    onSubmit={submitTo(onSubmit)}
  >
    <FieldRadioGroup {...props} required />
    <Button type="submit">Save</Button>
  </Form>
)

export const RadioGroupInForm = ({ onSubmit, ...props }: FormProps) => (
  <Form
    className="flex flex-col items-start gap-4"
    onSubmit={submitTo(onSubmit)}
  >
    <ComposedRadioGroup {...props} name="framework" />
    <Button type="submit">Save</Button>
  </Form>
)
