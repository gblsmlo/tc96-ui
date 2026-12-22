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
import preview from '../../../.storybook/preview'
import {
  type AlertDialogStoryArgs,
  alertDialogArgs,
  ComposedAlertDialog,
} from './alert-dialog-fixtures.tsx'

const meta = preview.type<{ args: AlertDialogStoryArgs }>().meta({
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
})

export const Default = meta.story()
