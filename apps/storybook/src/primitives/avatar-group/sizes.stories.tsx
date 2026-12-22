import { AvatarGroup } from '@tc96/primitives/avatar'
import preview from '../../../.storybook/preview'
import { avatarGroupArgs } from './avatar-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/AvatarGroup/Sizes',
  component: AvatarGroup,
  tags: ['!autodocs'],
  args: { ...avatarGroupArgs },
  argTypes: { children: { control: false } },
})

export const Small = meta.story({ args: { size: 'sm' } })

export const Large = meta.story({ args: { size: 'lg' } })

export const ExtraLarge = meta.story({ args: { size: 'xl' } })
