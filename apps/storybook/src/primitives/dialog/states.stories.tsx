import type { Meta, StoryObj } from '@storybook/react-vite'
import { Dialog } from '@tc96/primitives/dialog'
import { dialogArgs, openOnDocsPage, renderDialog } from './dialog-fixtures.tsx'

const meta = {
  args: dialogArgs,
  component: Dialog,
  parameters: openOnDocsPage,
  render: renderDialog,
  tags: ['!autodocs'],
  title: 'Primitives/Dialog/States',
} satisfies Meta<typeof Dialog>

export default meta

type Story = StoryObj<typeof meta>

/** The dialog already open, for reading its content without clicking the trigger. */
export const Open: Story = { args: { defaultOpen: true } }
