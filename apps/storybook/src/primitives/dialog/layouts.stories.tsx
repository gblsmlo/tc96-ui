import type { Meta, StoryObj } from '@storybook/react-vite'
import { Dialog } from '@tc96/primitives/dialog'
import {
  ComposedDialog,
  DetachedTriggerDialog,
  dialogArgs,
  dialogControlArgs,
  FieldInPanelDialog,
  mobile,
  NestedDialog,
  openOnDocsPage,
  renderDialog,
  ScrollingPanelDialog,
} from './dialog-fixtures.tsx'

const meta = {
  args: { ...dialogArgs, defaultOpen: true },
  component: Dialog,
  parameters: openOnDocsPage,
  render: renderDialog,
  tags: ['!autodocs'],
  title: 'Primitives/Dialog/Layouts',
} satisfies Meta<typeof Dialog>

export default meta

type Story = StoryObj<typeof meta>

/** Header with the title only; choose it when the title says enough. */
export const WithoutDescription: Story = {
  render: ({ defaultOpen, onOpenChange }) => (
    <ComposedDialog
      {...dialogControlArgs}
      defaultOpen={defaultOpen}
      description=""
      onOpenChange={onOpenChange}
    />
  ),
}

/** Header and footer with no body between them, for a confirmation that needs no content. */
export const WithoutPanel: Story = {
  render: ({ defaultOpen, onOpenChange }) => (
    <ComposedDialog
      {...dialogControlArgs}
      body=""
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    />
  ),
}

/** Header and body with no action row, for content the reader only reads. */
export const WithoutFooter: Story = {
  render: ({ defaultOpen, onOpenChange }) => (
    <ComposedDialog
      {...dialogControlArgs}
      defaultOpen={defaultOpen}
      footer={false}
      onOpenChange={onOpenChange}
    />
  ),
}

/** No close button at the top end; the footer's Cancel is the way out. */
export const WithoutCloseButton: Story = {
  render: ({ defaultOpen, onOpenChange }) => (
    <ComposedDialog
      {...dialogControlArgs}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      showCloseButton={false}
    />
  ),
}

/** Long body: the header and the footer stay in place and only the panel scrolls. */
export const ScrollingPanel: Story = {
  render: ({ defaultOpen }) => (
    <ScrollingPanelDialog defaultOpen={defaultOpen} />
  ),
}

/** Long body whose scrolling edges are not faded, for content that must stay fully legible at the edge. */
export const ScrollFadeOff: Story = {
  render: ({ defaultOpen }) => (
    <ScrollingPanelDialog defaultOpen={defaultOpen} scrollFade={false} />
  ),
}

/** Trigger outside the dialog, linked by a handle, for a trigger that lives far from the dialog's markup. */
export const DetachedTrigger: Story = {
  render: ({ defaultOpen }) => (
    <DetachedTriggerDialog defaultOpen={defaultOpen} />
  ),
}

/** A dialog opened from inside another; the parent dims and shrinks behind the child. */
export const Nested: Story = {
  render: ({ defaultOpen }) => <NestedDialog defaultOpen={defaultOpen} />,
}

/** A labelled text field in the panel, the usual body of an edit dialog. */
export const FieldInPanel: Story = {
  render: ({ defaultOpen, onOpenChange }) => (
    <FieldInPanelDialog defaultOpen={defaultOpen} onOpenChange={onOpenChange} />
  ),
}

/** On a phone the popup docks to the bottom edge at full width; the default on small screens. */
export const DockedToBottomOnMobile: Story = {
  globals: mobile,
}

/** On a phone the popup keeps floating with a margin instead of docking; choose it for short dialogs. */
export const FloatingOnMobile: Story = {
  globals: mobile,
  render: ({ defaultOpen, onOpenChange }) => (
    <ComposedDialog
      {...dialogControlArgs}
      bottomStickOnMobile={false}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    />
  ),
}
