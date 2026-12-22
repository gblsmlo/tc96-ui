import { Alert } from '@tc96/primitives/alert'
import preview from '../../../.storybook/preview'
import { AlertCanvas, AlertParts, alertArgs } from './alert-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Alert/Variants',
  component: Alert,
  tags: ['!autodocs'],
  decorators: [AlertCanvas],
  args: { ...alertArgs },
  argTypes: { children: { control: false } },
})

/** For a failure the user has to fix or retry. */
export const ErrorVariant = meta.story({
  args: { children: <AlertParts variant="error" />, variant: 'error' },
})

/** For neutral information that helps with the current task. */
export const Info = meta.story({
  args: { children: <AlertParts variant="info" />, variant: 'info' },
})

/** For confirming that an action finished. */
export const Success = meta.story({
  args: { children: <AlertParts variant="success" />, variant: 'success' },
})

/** For a risk the user should know about before going on. */
export const Warning = meta.story({
  args: { children: <AlertParts variant="warning" />, variant: 'warning' },
})
