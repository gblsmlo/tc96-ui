import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import {
  ana,
  avatarArgs,
  brokenPhoto,
  withoutPhotoArgs,
} from './avatar-fixtures.tsx'

const meta = {
  title: 'Primitives/Avatar/States',
  component: Avatar,
  tags: ['!autodocs'],
  args: avatarArgs,
  argTypes: { children: { control: false }, render: { control: false } },
} satisfies Meta<typeof Avatar>

export default meta

type Story = StoryObj<typeof meta>

export const WithoutPhoto: Story = {
  args: withoutPhotoArgs,
  parameters: {
    docs: {
      description: {
        story:
          'The initials alone, for a person with no photo. The avatar keeps its size and reads as the initials.',
      },
    },
  },
}

export const PhotoFailed: Story = {
  args: {
    children: (
      <>
        <AvatarImage alt={ana.name} src={brokenPhoto} />
        <AvatarFallback>{ana.initials}</AvatarFallback>
      </>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          'The photo could not be loaded, so the initials show in its place. Pass the same fallback you would use without a photo.',
      },
    },
  },
}
