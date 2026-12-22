import { ScrollArea } from '@tc96/primitives/scroll-area'
import preview from '../../../.storybook/preview'
import { FileList, scrollAreaArgs } from './scroll-area-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/ScrollArea/States',
  component: ScrollArea,
  tags: ['!autodocs'],
  args: { ...scrollAreaArgs },
  render: (args) => (
    <ScrollArea {...args}>
      <FileList />
    </ScrollArea>
  ),
})

/** The content fits; there is nothing to scroll and no scrollbar. */
export const NoOverflow = meta.story({
  render: (args) => (
    <ScrollArea {...args}>
      <FileList rows={3} />
    </ScrollArea>
  ),
})
