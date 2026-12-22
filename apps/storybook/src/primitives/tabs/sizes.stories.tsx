import {
  Tabs,
  type TabsListProps,
  type TabsTabProps,
} from '@tc96/primitives/tabs'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ProjectTabs, TabsCanvas, tabsArgs } from './tabs-fixtures.tsx'

type SizeArgs = {
  listSize?: TabsListProps['size']
  tabSize?: TabsTabProps['size']
}

const meta = preview.type<{ args: SizeArgs }>().meta({
  title: 'Primitives/Tabs/Sizes',
  component: Tabs,
  tags: ['!autodocs'],
  decorators: [TabsCanvas],
  args: { ...tabsArgs, onValueChange: fn() },
  render: ({ listSize, tabSize, ...args }) => (
    <ProjectTabs {...args} list={{ size: listSize }} secondTabSize={tabSize} />
  ),
})

export const ListSmall = meta.story({ args: { listSize: 'sm' } })

export const ListLarge = meta.story({ args: { listSize: 'lg' } })

export const TabLarge = meta.story({ args: { tabSize: 'lg' } })
