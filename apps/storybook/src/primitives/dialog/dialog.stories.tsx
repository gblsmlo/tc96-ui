import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  DialogViewport,
} from '@tc96/primitives/dialog'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedDialog,
  type DialogStoryArgs,
  dialogArgs,
} from './dialog-fixtures.tsx'

const meta = preview.type<{ args: DialogStoryArgs }>().meta({
  title: 'Primitives/Dialog',
  component: Dialog,
  subcomponents: {
    DialogBackdrop,
    DialogClose,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogPanel,
    DialogPopup,
    DialogPortal,
    DialogTitle,
    DialogTrigger,
    DialogViewport,
  },
  tags: ['autodocs'],
  args: { ...dialogArgs, onAction: fn(), onOpenChange: fn() },
  render: (args) => <ComposedDialog {...args} />,
})

export const Default = meta.story()
