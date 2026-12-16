import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@tc96/primitives/alert-dialog'
import { fn } from 'storybook/test'
import {
  type AlertDialogStoryArgs,
  alertDialogArgs,
  ComposedAlertDialog,
} from './alert-dialog-fixtures.tsx'

const meta = {
  title: 'Primitives/AlertDialog',
  component: AlertDialog,
  subcomponents: {
    AlertDialogClose,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogPopup,
    AlertDialogTitle,
    AlertDialogTrigger,
  },
  tags: ['autodocs'],
  args: { ...alertDialogArgs, onConfirm: fn(), onOpenChange: fn() },
  render: (args) => <ComposedAlertDialog {...args} />,
} satisfies Meta<AlertDialogStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
