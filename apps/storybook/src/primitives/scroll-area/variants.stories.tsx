import { ScrollArea } from '@tc96/primitives/scroll-area'
import preview from '../../../.storybook/preview'
import { FileList, scrollAreaArgs } from './scroll-area-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/ScrollArea/Variants',
  component: ScrollArea,
  tags: ['!autodocs'],
  args: { ...scrollAreaArgs },
  render: (args) => (
    <ScrollArea {...args}>
      <FileList />
    </ScrollArea>
  ),
})

/** When the cut edge should show that there is more to scroll. */
export const FadedEdges = meta.story({ args: { scrollFade: true } })
