import { AlertDialog } from '@tc96/primitives/alert-dialog'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  type AlertDialogStoryArgs,
  alertDialogArgs,
  ComposedAlertDialog,
} from './alert-dialog-fixtures.tsx'

const meta = preview.type<{ args: AlertDialogStoryArgs }>().meta({
  title: 'Primitives/AlertDialog/Variants',
  component: AlertDialog,
  tags: ['!autodocs'],
  args: { ...alertDialogArgs, onConfirm: fn(), onOpenChange: fn() },
  render: (args) => <ComposedAlertDialog {...args} />,
})

/** For a short dialog where the answers need no band of their own. */
export const FooterBare = meta.story({
  args: { defaultOpen: true, footerVariant: 'bare' },
})
