import { Group, GroupSeparator, GroupText } from '@tc96/primitives/group'
import preview from '../../../.storybook/preview'
import { groupArgs } from './group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Group',
  component: Group,
  subcomponents: { GroupSeparator, GroupText },
  tags: ['autodocs'],
  args: groupArgs,
  argTypes: { children: { control: false } },
})

export const Default = meta.story()
