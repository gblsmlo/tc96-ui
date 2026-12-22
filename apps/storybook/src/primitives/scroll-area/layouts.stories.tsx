import { ScrollArea } from '@tc96/primitives/scroll-area'
import preview from '../../../.storybook/preview'
import {
  FileList,
  FileStrip,
  FileTable,
  FilesWithFooter,
  SharedFolder,
  scrollAreaArgs,
} from './scroll-area-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/ScrollArea/Layouts',
  component: ScrollArea,
  tags: ['!autodocs'],
  args: { ...scrollAreaArgs },
  render: (args) => (
    <ScrollArea {...args}>
      <FileList />
    </ScrollArea>
  ),
})

/** When the items sit side by side, such as a strip of cards. */
export const RowOfCards = meta.story({
  args: { className: 'w-96 max-w-full rounded-lg border' },
  render: (args) => (
    <ScrollArea {...args}>
      <FileStrip />
    </ScrollArea>
  ),
})

/** When the rows are wider and longer than the area, such as a table. */
export const RowsWiderThanTheArea = meta.story({
  args: { className: 'h-72 w-80 max-w-full rounded-lg border' },
  render: (args) => (
    <ScrollArea {...args}>
      <FileTable />
    </ScrollArea>
  ),
})

/** When a short list needs its summary at the bottom of the area. */
export const FooterAtTheBottom = meta.story({
  args: { fill: true },
  render: (args) => (
    <ScrollArea {...args}>
      <FilesWithFooter />
    </ScrollArea>
  ),
})

/** When a list scrolls on its own inside a page that also scrolls. */
export const NestedArea = meta.story({
  args: { className: 'h-80 w-72 rounded-lg border' },
  render: (args) => <SharedFolder {...args} />,
})

/** When the scrollbar must never cover the content. */
export const GutterBesideContent = meta.story({
  args: { scrollbarGutter: true },
})

/** When long names must be read whole, by scrolling sideways. */
export const LongNamesScrollingSideways = meta.story({
  args: { clampContentMinWidth: false },
})
