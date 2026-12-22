import { Dialog } from '@tc96/primitives/dialog'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedDialog,
  DetachedTriggerDialog,
  DialogInsideDialog,
  type DialogStoryArgs,
  dialogArgs,
  mobileViewport,
  ScrollingPanelDialog,
} from './dialog-fixtures.tsx'

const meta = preview.type<{ args: DialogStoryArgs }>().meta({
  title: 'Primitives/Dialog/Layouts',
  component: Dialog,
  tags: ['!autodocs'],
  args: { ...dialogArgs, onAction: fn(), onOpenChange: fn() },
  render: (args) => <ComposedDialog {...args} />,
})

/** When the title alone says what the task is. */
export const WithoutDescription = meta.story({
  args: { defaultOpen: true, description: '' },
})

/** When the header already says all there is to read before answering. */
export const WithoutPanel = meta.story({
  args: { body: '', defaultOpen: true },
})

/** When the dialog only informs and has nothing to confirm. */
export const WithoutFooter = meta.story({
  args: { defaultOpen: true, footer: false },
})

/** When the footer already offers the way out. */
export const WithoutCloseButton = meta.story({
  args: { defaultOpen: true, showCloseButton: false },
})

/** When the content is taller than the screen: only the panel scrolls. */
export const ScrollingPanel = meta.story({
  args: { defaultOpen: true },
  render: (args) => <ScrollingPanelDialog {...args} />,
})

/** When the button that opens the dialog sits outside the dialog's root. */
export const DetachedTrigger = meta.story({
  render: (args) => <DetachedTriggerDialog {...args} />,
})

/** When a task inside a dialog needs a dialog of its own. */
export const Nested = meta.story({
  render: (args) => <DialogInsideDialog {...args} />,
})

/** On a phone the dialog spans the width and sits on the bottom edge. */
export const BottomEdgeOnMobile = meta.story({
  args: { defaultOpen: true },
  globals: mobileViewport,
})

/** On a phone, when the dialog should float like on a wider screen. */
export const FloatingOnMobile = meta.story({
  args: { bottomStickOnMobile: false, defaultOpen: true },
  globals: mobileViewport,
})
