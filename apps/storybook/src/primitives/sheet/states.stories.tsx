import { Sheet } from '@tc96/primitives/sheet'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedSheet,
  type SheetStoryArgs,
  sheetArgs,
} from './sheet-fixtures.tsx'

const meta = preview.type<{ args: SheetStoryArgs }>().meta({
  title: 'Primitives/Sheet/States',
  component: Sheet,
  tags: ['!autodocs'],
  args: { ...sheetArgs, onAction: fn(), onOpenChange: fn() },
  render: (args) => <ComposedSheet {...args} />,
})

/** The user works in the sheet or closes it: the page behind is inert. */
export const Open = meta.story({
  args: { defaultOpen: true },
})
