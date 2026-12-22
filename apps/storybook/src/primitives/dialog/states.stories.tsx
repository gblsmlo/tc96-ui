import { Dialog } from '@tc96/primitives/dialog'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedDialog,
  type DialogStoryArgs,
  dialogArgs,
} from './dialog-fixtures.tsx'

const meta = preview.type<{ args: DialogStoryArgs }>().meta({
  title: 'Primitives/Dialog/States',
  component: Dialog,
  tags: ['!autodocs'],
  args: { ...dialogArgs, onAction: fn(), onOpenChange: fn() },
  render: (args) => <ComposedDialog {...args} />,
})

/** The user works in the dialog or closes it: the page behind is inert. */
export const Open = meta.story({ args: { defaultOpen: true } })
