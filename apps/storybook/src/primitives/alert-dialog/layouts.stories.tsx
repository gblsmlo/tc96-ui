import type { Meta, StoryObj } from '@storybook/react-vite'
import { AlertDialog } from '@tc96/primitives/alert-dialog'
import { fn } from 'storybook/test'
import {
  AlertDialogInsideDialog,
  type AlertDialogStoryArgs,
  AlertDialogWithBody,
  alertDialogArgs,
  ComposedAlertDialog,
  DetachedTriggerAlertDialog,
  mobileViewport,
} from './alert-dialog-fixtures.tsx'

const meta = {
  title: 'Primitives/AlertDialog/Layouts',
  component: AlertDialog,
  tags: ['!autodocs'],
  args: { ...alertDialogArgs, onConfirm: fn(), onOpenChange: fn() },
  render: (args) => <ComposedAlertDialog {...args} />,
} satisfies Meta<AlertDialogStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

/** When the user needs to see what the action changes before answering. */
export const BodyBetweenHeaderAndFooter: Story = {
  args: { defaultOpen: true },
  render: (args) => <AlertDialogWithBody {...args} />,
}

/** When the button that opens the dialog sits outside the dialog's root. */
export const DetachedTrigger: Story = {
  render: (args) => <DetachedTriggerAlertDialog {...args} />,
}

/** When the question comes from a task already open in a dialog. */
export const InsideDialog: Story = {
  args: { defaultOpen: true },
  render: (args) => <AlertDialogInsideDialog {...args} />,
}

/** When the title alone says what happens. */
export const WithoutDescription: Story = {
  args: { defaultOpen: true, description: '' },
}

/** When the only answer is to acknowledge, with no way back. */
export const WithoutCancel: Story = {
  args: { cancelLabel: '', defaultOpen: true },
}

/** On a phone the dialog spans the width and sits on the bottom edge. */
export const BottomEdgeOnMobile: Story = {
  args: { defaultOpen: true },
  globals: mobileViewport,
}

/** On a phone, when the dialog should float like on a wider screen. */
export const FloatingOnMobile: Story = {
  args: { bottomStickOnMobile: false, defaultOpen: true },
  globals: mobileViewport,
}
