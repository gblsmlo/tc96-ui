import type { Meta, StoryObj } from '@storybook/react-vite'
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
import { dialogArgs, renderDialog } from './dialog-fixtures.tsx'

const meta = {
  args: dialogArgs,
  argTypes: { onOpenChange: { control: false } },
  component: Dialog,
  render: renderDialog,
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
  title: 'Primitives/Dialog',
} satisfies Meta<typeof Dialog>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
