import { Field, FieldError, FieldLabel } from '../field'
import {
  Select,
  SelectItem,
  SelectPopup,
  type SelectProps,
  SelectTrigger,
  type SelectTriggerProps,
  SelectValue,
} from './select'

const themes = [
  { label: 'Light', value: 'light' },
  { label: 'Dark', value: 'dark' },
  { label: 'Same as the phone', value: 'system' },
]

export interface ThemeSelectProps extends SelectProps {
  disabledOption?: string
  longList?: boolean
  trigger?: SelectTriggerProps
}

export const ThemeSelect = ({
  disabledOption,
  longList = false,
  trigger,
  ...props
}: ThemeSelectProps) => {
  const options = longList
    ? Array.from({ length: 30 }, (_, index) => ({
        label: `Option ${index + 1}`,
        value: String(index + 1),
      }))
    : themes
  return (
    <Select items={options} {...props}>
      <SelectTrigger {...trigger}>
        <SelectValue placeholder="Choose a theme" />
      </SelectTrigger>
      <SelectPopup>
        {options.map(({ label, value }) => (
          <SelectItem
            disabled={value === disabledOption}
            key={value}
            value={value}
          >
            {label}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  )
}

export const ThemeField = ({
  invalid,
  ...props
}: ThemeSelectProps & { invalid?: boolean }) => (
  <Field invalid={invalid}>
    <FieldLabel>Theme</FieldLabel>
    <ThemeSelect {...props} />
    <FieldError>Choose a theme to continue.</FieldError>
  </Field>
)
