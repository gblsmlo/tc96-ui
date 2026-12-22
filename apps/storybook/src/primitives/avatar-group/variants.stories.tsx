import { AvatarGroup } from '@tc96/primitives/avatar'
import preview from '../../../.storybook/preview'
import { avatarGroupArgs } from './avatar-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/AvatarGroup/Variants',
  component: AvatarGroup,
  tags: ['!autodocs'],
  args: { ...avatarGroupArgs },
  argTypes: { children: { control: false } },
})

/** When the last person matters most, such as the newest to join. */
export const LastOnTop = meta.story({ args: { topmost: 'last' } })
