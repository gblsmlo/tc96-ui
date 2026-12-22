import { Avatar } from '@tc96/primitives/avatar'
import preview from '../../../.storybook/preview'
import { avatarArgs } from './avatar-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Avatar/Sizes',
  component: Avatar,
  tags: ['!autodocs'],
  args: { ...avatarArgs },
  argTypes: { children: { control: false }, render: { control: false } },
})

export const Small = meta.story({ args: { size: 'sm' } })

export const Large = meta.story({ args: { size: 'lg' } })

export const ExtraLarge = meta.story({ args: { size: 'xl' } })
