import { AlertDialog } from '@tc96/primitives/alert-dialog'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  type AlertDialogStoryArgs,
  alertDialogArgs,
  ComposedAlertDialog,
} from './alert-dialog-fixtures.tsx'

const meta = preview.type<{ args: AlertDialogStoryArgs }>().meta({
  title: 'Primitives/AlertDialog/States',
  component: AlertDialog,
  tags: ['!autodocs'],
  args: { ...alertDialogArgs, onConfirm: fn(), onOpenChange: fn() },
  render: (args) => <ComposedAlertDialog {...args} />,
})

/** The user can only answer: the page behind it does not respond. */
export const Open = meta.story({ args: { defaultOpen: true } })
