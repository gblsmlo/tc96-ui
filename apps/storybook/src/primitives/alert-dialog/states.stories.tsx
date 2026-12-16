import type { Meta, StoryObj } from '@storybook/react-vite'
import { AlertDialog } from '@tc96/primitives/alert-dialog'
import { fn } from 'storybook/test'
import {
  type AlertDialogStoryArgs,
  alertDialogArgs,
  ComposedAlertDialog,
} from './alert-dialog-fixtures.tsx'

const meta = {
  title: 'Primitives/AlertDialog/States',
  component: AlertDialog,
  tags: ['!autodocs'],
  args: { ...alertDialogArgs, onConfirm: fn(), onOpenChange: fn() },
  render: (args) => <ComposedAlertDialog {...args} />,
} satisfies Meta<AlertDialogStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

/** The user can only answer: the page behind it does not respond. */
export const Open: Story = { args: { defaultOpen: true } }
