import { Sheet } from '@tc96/primitives/sheet'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedSheet,
  ScrollingPanelSheet,
  type SheetStoryArgs,
  sheetArgs,
} from './sheet-fixtures.tsx'

const meta = preview.type<{ args: SheetStoryArgs }>().meta({
  title: 'Primitives/Sheet/Variants',
  component: Sheet,
  tags: ['!autodocs'],
  args: { ...sheetArgs, onAction: fn(), onOpenChange: fn() },
  render: (args) => <ComposedSheet {...args} />,
})

/** When the panel should float over the page rather than join its edge. */
export const Inset = meta.story({
  args: { defaultOpen: true, variant: 'inset' },
})

/** When the actions should sit on the popup background, with no band. */
export const FooterBare = meta.story({
  args: { defaultOpen: true, footerVariant: 'bare' },
})

/** When the faded edges would hide text the user has to read. */
export const PanelWithoutScrollFade = meta.story({
  args: { defaultOpen: true, scrollFade: false },
  render: (args) => <ScrollingPanelSheet {...args} />,
})
