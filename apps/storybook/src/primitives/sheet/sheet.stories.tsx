import {
  Sheet,
  SheetBackdrop,
  SheetClose,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetPortal,
  SheetTitle,
  SheetTrigger,
  SheetViewport,
} from '@tc96/primitives/sheet'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedSheet,
  type SheetStoryArgs,
  sheetArgs,
} from './sheet-fixtures.tsx'

const meta = preview.type<{ args: SheetStoryArgs }>().meta({
  title: 'Primitives/Sheet',
  component: Sheet,
  subcomponents: {
    SheetBackdrop,
    SheetClose,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetPanel,
    SheetPopup,
    SheetPortal,
    SheetTitle,
    SheetTrigger,
    SheetViewport,
  },
  tags: ['autodocs'],
  args: { ...sheetArgs, onAction: fn(), onOpenChange: fn() },
  render: (args) => <ComposedSheet {...args} />,
})

export const Default = meta.story()
