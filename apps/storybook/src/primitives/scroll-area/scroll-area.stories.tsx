import { ScrollArea, ScrollBar } from '@tc96/primitives/scroll-area'
import preview from '../../../.storybook/preview'
import { FileList, scrollAreaArgs } from './scroll-area-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/ScrollArea',
  component: ScrollArea,
  subcomponents: { ScrollBar },
  tags: ['autodocs'],
  args: { ...scrollAreaArgs },
  render: (args) => (
    <ScrollArea {...args}>
      <FileList />
    </ScrollArea>
  ),
})

export const Default = meta.story()
