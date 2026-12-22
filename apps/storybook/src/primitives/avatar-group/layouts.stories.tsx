import { AvatarGroup } from '@tc96/primitives/avatar'
import preview from '../../../.storybook/preview'
import { avatarGroupArgs, GroupAvatars } from './avatar-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/AvatarGroup/Layouts',
  component: AvatarGroup,
  tags: ['!autodocs'],
  args: { ...avatarGroupArgs },
  argTypes: { children: { control: false } },
})

/** When more people take part than the row shows. */
export const WithCount = meta.story({
  args: {
    'aria-label': 'Ana Souza, Bruno Lima, Carla Mendes and 3 more',
    children: <GroupAvatars count />,
  },
})
