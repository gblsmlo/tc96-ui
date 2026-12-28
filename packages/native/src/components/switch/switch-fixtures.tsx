import { Field, FieldLabel } from '../field'
import { Switch, type SwitchProps } from './switch'

export const switchArgs = { 'aria-label': 'Reminders' }

export const ReminderField = (props: SwitchProps) => (
  <Field className="flex-row items-center justify-between">
    <FieldLabel>Reminders</FieldLabel>
    <Switch {...props} />
  </Field>
)
