import type { Meta, StoryObj } from '@storybook/react-vite'
import { Alert } from '@tc96/primitives/alert'
import { AlertCanvas, AlertParts, alertArgs } from './alert-fixtures.tsx'

const meta = {
  title: 'Primitives/Alert/Variants',
  component: Alert,
  tags: ['!autodocs'],
  args: { ...alertArgs },
  argTypes: { children: { control: false } },
  decorators: [AlertCanvas],
} satisfies Meta<typeof Alert>

export default meta

type Story = StoryObj<typeof meta>

/** For a failure the user has to fix or retry. */
export const ErrorVariant: Story = {
  args: { children: <AlertParts variant="error" />, variant: 'error' },
}

/** For neutral information that helps with the current task. */
export const Info: Story = {
  args: { children: <AlertParts variant="info" />, variant: 'info' },
}

/** For confirming that an action finished. */
export const Success: Story = {
  args: { children: <AlertParts variant="success" />, variant: 'success' },
}

/** For a risk the user should know about before going on. */
export const Warning: Story = {
  args: { children: <AlertParts variant="warning" />, variant: 'warning' },
}
