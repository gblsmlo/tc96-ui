import { Sheet } from '@tc96/primitives/sheet'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedSheet,
  DetachedTriggerSheet,
  longTitle,
  ScrollingPanelSheet,
  type SheetStoryArgs,
  sheetArgs,
} from './sheet-fixtures.tsx'

const meta = preview.type<{ args: SheetStoryArgs }>().meta({
  title: 'Primitives/Sheet/Layouts',
  component: Sheet,
  tags: ['!autodocs'],
  args: { ...sheetArgs, onAction: fn(), onOpenChange: fn() },
  render: (args) => <ComposedSheet {...args} />,
})

/** For navigation or filters that belong at the start of the page. */
export const PanelOnLeft = meta.story({
  args: { defaultOpen: true, side: 'left' },
})

/** For a short message or tool that reads above the page. */
export const PanelOnTop = meta.story({
  args: { defaultOpen: true, side: 'top' },
})

/** For actions that should sit within reach of the thumb on a phone. */
export const PanelOnBottom = meta.story({
  args: { defaultOpen: true, side: 'bottom' },
})

/** When the title alone says what the sheet holds. */
export const WithoutDescription = meta.story({
  args: { defaultOpen: true, description: '' },
})

/** When the header already says all there is to read. */
export const WithoutPanel = meta.story({
  args: { defaultOpen: true, body: '' },
})

/** When the sheet only informs and has nothing to confirm. */
export const WithoutFooter = meta.story({
  args: { defaultOpen: true, footer: false },
})

/** When the footer already offers the way out. */
export const WithoutCloseButton = meta.story({
  args: { defaultOpen: true, showCloseButton: false },
})

/** When the title is long: it wraps and stays clear of the close button. */
export const LongTitle = meta.story({
  args: { defaultOpen: true, title: longTitle },
})

/** When the content is taller than the screen: only the panel scrolls. */
export const ScrollingPanel = meta.story({
  args: { defaultOpen: true },
  render: (args) => <ScrollingPanelSheet {...args} />,
})

/** When the button that opens the sheet sits outside the sheet's root. */
export const DetachedTrigger = meta.story({
  render: (args) => <DetachedTriggerSheet {...args} />,
})
