import { Tabs, type TabsListProps } from '@tc96/primitives/tabs'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ProjectTabs, TabsCanvas, tabsArgs } from './tabs-fixtures.tsx'

type ListArgs = { listVariant?: TabsListProps['variant'] }

const meta = preview.type<{ args: ListArgs }>().meta({
  title: 'Primitives/Tabs/Variants',
  component: Tabs,
  tags: ['!autodocs'],
  decorators: [TabsCanvas],
  args: { ...tabsArgs, onValueChange: fn() },
  render: ({ listVariant, ...args }) => (
    <ProjectTabs {...args} list={{ variant: listVariant }} />
  ),
})

/** For tabs that head a page section, where a filled pill weighs too much. */
export const ListUnderline = meta.story({
  args: { listVariant: 'underline' },
})
