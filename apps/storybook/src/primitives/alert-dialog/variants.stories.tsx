import type { Meta, StoryObj } from '@storybook/react-vite'
import { AlertDialog } from '@tc96/primitives/alert-dialog'
import { fn } from 'storybook/test'
import {
  type AlertDialogStoryArgs,
  alertDialogArgs,
  ComposedAlertDialog,
} from './alert-dialog-fixtures.tsx'

const meta = {
  title: 'Primitives/AlertDialog/Variants',
  component: AlertDialog,
  tags: ['!autodocs'],
  args: { ...alertDialogArgs, onConfirm: fn(), onOpenChange: fn() },
  render: (args) => <ComposedAlertDialog {...args} />,
} satisfies Meta<AlertDialogStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

/** For a short dialog where the answers need no band of their own. */
export const FooterBare: Story = {
  args: { defaultOpen: true, footerVariant: 'bare' },
}
