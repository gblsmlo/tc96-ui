import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { expect, fn, isInaccessible, waitFor } from 'storybook/test'
import {
  ana,
  avatarArgs,
  avatarSizeClasses,
  brokenPhoto,
  withoutPhotoArgs,
} from './avatar-fixtures.tsx'

const onLoadingStatusChange = fn()

const meta = {
  title: 'Primitives/Avatar/Behaviors',
  component: Avatar,
  tags: ['!autodocs'],
  args: avatarArgs,
  argTypes: { children: { control: false }, render: { control: false } },
  beforeEach: () => {
    onLoadingStatusChange.mockClear()
  },
} satisfies Meta<typeof Avatar>

export default meta

type Story = StoryObj<typeof meta>

export const ShowsThePhotoInsteadOfTheInitials: Story = {
  play: async ({ canvas }) => {
    const image = await canvas.findByRole('img', { name: ana.name })
    await waitFor(() => expect(canvas.queryByText(ana.initials)).toBeNull())
    const avatarBox = image.parentElement?.getBoundingClientRect()
    const imageBox = image.getBoundingClientRect()
    await expect(imageBox.width).toBe(avatarBox?.width)
    await expect(imageBox.height).toBe(avatarBox?.height)
  },
}

export const ShowsTheInitialsWithoutAPhoto: Story = {
  args: withoutPhotoArgs,
  play: async ({ canvas }) => {
    await expect(canvas.getByText(ana.initials)).toBeVisible()
    await expect(canvas.queryByRole('img')).toBeNull()
  },
}

export const ScalesWithTheSizeVariable: Story = {
  args: { className: avatarSizeClasses['48px'] },
  play: async ({ canvas }) => {
    const { height, width } = (
      await canvas.findByRole('img', { name: ana.name })
    ).getBoundingClientRect()
    await expect(width).toBe(48)
    await expect(height).toBe(48)
  },
}

export const ReportsTheLoadedStatus: Story = {
  args: {
    children: (
      <>
        <AvatarImage
          alt={ana.name}
          onLoadingStatusChange={onLoadingStatusChange}
          src={ana.photo}
        />
        <AvatarFallback>{ana.initials}</AvatarFallback>
      </>
    ),
  },
  tags: ['!dev'],
  play: async ({ canvas }) => {
    await waitFor(() =>
      expect(onLoadingStatusChange).toHaveBeenLastCalledWith('loaded'),
    )
    await expect(onLoadingStatusChange).not.toHaveBeenCalledWith('error')
    await expect(canvas.getByRole('img', { name: ana.name })).toBeVisible()
  },
}

export const KeepsTheFailedPhotoMountedAndHidden: Story = {
  args: {
    children: (
      <>
        <AvatarImage
          alt={ana.name}
          keepMounted
          onLoadingStatusChange={onLoadingStatusChange}
          src={brokenPhoto}
        />
        <AvatarFallback>{ana.initials}</AvatarFallback>
      </>
    ),
  },
  tags: ['!dev'],
  play: async ({ canvas }) => {
    await waitFor(() =>
      expect(onLoadingStatusChange).toHaveBeenLastCalledWith('error'),
    )
    const image = canvas.getByAltText(ana.name)
    await expect(isInaccessible(image)).toBe(true)
    await expect(image).not.toBeVisible()
    await expect(canvas.getByText(ana.initials)).toBeVisible()
  },
}

export const ShowsTheFallbackOnlyAfterTheDelay: Story = {
  args: {
    children: <AvatarFallback delay={1500}>{ana.initials}</AvatarFallback>,
  },
  tags: ['!dev'],
  play: async ({ canvas }) => {
    await expect(canvas.queryByText(ana.initials)).toBeNull()
    await expect(
      await canvas.findByText(ana.initials, undefined, { timeout: 3000 }),
    ).toBeVisible()
  },
}

export const CallsOnClickWhenRenderedAsAButton: Story = {
  args: {
    'aria-label': ana.name,
    onClick: fn(),
    render: <button type="button" />,
  },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: ana.name })
    await userEvent.tab()
    await expect(button).toHaveFocus()
    await userEvent.click(button)
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}
