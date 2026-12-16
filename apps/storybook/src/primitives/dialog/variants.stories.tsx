import type { Meta, StoryObj } from '@storybook/react-vite'
import { Dialog } from '@tc96/primitives/dialog'
import {
  ComposedDialog,
  dialogArgs,
  dialogControlArgs,
  openOnDocsPage,
} from './dialog-fixtures.tsx'

const meta = {
  args: { ...dialogArgs, defaultOpen: true },
  component: Dialog,
  parameters: openOnDocsPage,
  tags: ['!autodocs'],
  title: 'Primitives/Dialog/Variants',
} satisfies Meta<typeof Dialog>

export default meta

type Story = StoryObj<typeof meta>

/** The footer without its top border and muted background, for a dialog whose actions should blend into the content. */
export const Bare: Story = {
  render: ({ defaultOpen, onOpenChange }) => (
    <ComposedDialog
      {...dialogControlArgs}
      defaultOpen={defaultOpen}
      footerVariant="bare"
      onOpenChange={onOpenChange}
    />
  ),
}
