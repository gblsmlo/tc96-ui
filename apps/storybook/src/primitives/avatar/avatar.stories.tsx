import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import preview from '../../../.storybook/preview'
import { avatarArgs } from './avatar-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Avatar',
  component: Avatar,
  subcomponents: { AvatarFallback, AvatarImage },
  tags: ['autodocs'],
  args: { ...avatarArgs },
  argTypes: { children: { control: false }, render: { control: false } },
})

export const Default = meta.story()
