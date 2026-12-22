import { AvatarGroup, AvatarGroupCount } from '@tc96/primitives/avatar'
import preview from '../../../.storybook/preview'
import { avatarGroupArgs } from './avatar-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/AvatarGroup',
  component: AvatarGroup,
  subcomponents: { AvatarGroupCount },
  tags: ['autodocs'],
  args: { ...avatarGroupArgs },
  argTypes: { children: { control: false } },
})

export const Default = meta.story()
