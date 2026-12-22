import { Avatar } from '@tc96/primitives/avatar'
import preview from '../../../.storybook/preview'
import { avatarArgs, initialsOnly } from './avatar-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Avatar/Layouts',
  component: Avatar,
  tags: ['!autodocs'],
  args: { ...avatarArgs },
  argTypes: { children: { control: false }, render: { control: false } },
})

/** When the person has no photo: the initials fill the circle. */
export const WithoutImage = meta.story({ args: { children: initialsOnly } })
