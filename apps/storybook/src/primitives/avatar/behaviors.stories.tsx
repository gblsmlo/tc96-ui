import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  type AvatarPrimitive,
} from '@tc96/primitives/avatar'
import type { ComponentProps } from 'react'
import { expect, fn, isInaccessible, waitFor } from 'storybook/test'
import {
  AvatarSizeRow,
  ana,
  avatarArgs,
  brokenPhoto,
  initialsOnly,
} from './avatar-fixtures.tsx'

type AvatarBehaviorArgs = ComponentProps<typeof Avatar> & {
  onLoadingStatusChange?: AvatarPrimitive.Image.Props['onLoadingStatusChange']
}

const meta = {
  title: 'Primitives/Avatar/Behaviors',
  component: Avatar,
  tags: ['!autodocs'],
  args: { ...avatarArgs },
  argTypes: { children: { control: false }, render: { control: false } },
} satisfies Meta<AvatarBehaviorArgs>

export default meta

type Story = StoryObj<AvatarBehaviorArgs>

const avatarIn = (canvasElement: HTMLElement) => {
  const avatar = canvasElement.querySelector('[data-slot="avatar"]')
  if (!(avatar instanceof HTMLElement))
    throw new Error('The avatar did not render.')
  return avatar
}

export const ImageReplacesTheFallbackOnceLoaded: Story = {
  play: async ({ canvas, canvasElement }) => {
    const image = await canvas.findByRole('img', { name: ana.name })
    await waitFor(() => expect(canvas.queryByText(ana.initials)).toBeNull())
    const avatarBox = avatarIn(canvasElement).getBoundingClientRect()
    const imageBox = image.getBoundingClientRect()
    await expect(imageBox.width).toBe(avatarBox.width)
    await expect(imageBox.height).toBe(avatarBox.height)
  },
}

export const FallbackShowsWhenTheImageFails: Story = {
  args: {
    children: (
      <>
        <AvatarImage alt={ana.name} src={brokenPhoto} />
        <AvatarFallback>{ana.initials}</AvatarFallback>
      </>
    ),
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText(ana.initials)).toBeVisible()
    await expect(canvas.queryByRole('img', { name: ana.name })).toBeNull()
  },
}

export const MeasuresThirtyTwoPixelsByDefault: Story = {
  args: { children: initialsOnly },
  play: async ({ canvasElement }) => {
    const { height, width } = avatarIn(canvasElement).getBoundingClientRect()
    await expect(width).toBe(32)
    await expect(height).toBe(32)
  },
}

export const FallbackFillsTheAvatar: Story = {
  args: { children: initialsOnly },
  play: async ({ canvas, canvasElement }) => {
    const avatar = avatarIn(canvasElement).getBoundingClientRect()
    const fallback = canvas.getByText(ana.initials).getBoundingClientRect()
    await expect(fallback.height).toBe(avatar.height)
    await expect(fallback.width).toBe(avatar.width)
  },
}

export const EachSizeMeasuresItsPixels: Story = {
  render: () => <AvatarSizeRow />,
  play: async ({ canvasElement }) => {
    const avatars = [
      ...canvasElement.querySelectorAll<HTMLElement>('[data-slot="avatar"]'),
    ]
    await expect(avatars).toHaveLength(4)
    for (const avatar of avatars) {
      const { height, width } = avatar.getBoundingClientRect()
      const pixels = Number(avatar.dataset.pixels)
      await expect(height).toBe(pixels)
      await expect(width).toBe(pixels)
    }
  },
}

export const InitialsOfSmAreTenPixels: Story = {
  args: { children: initialsOnly, size: 'sm' },
  play: async ({ canvas }) => {
    await expect(
      getComputedStyle(canvas.getByText(ana.initials)).fontSize,
    ).toBe('10px')
  },
}

export const ReportsTheLoadedStatus: Story = {
  args: { onLoadingStatusChange: fn() },
  render: ({ onLoadingStatusChange, ...args }) => (
    <Avatar {...args}>
      <AvatarImage
        alt={ana.name}
        onLoadingStatusChange={onLoadingStatusChange}
        src={ana.photo}
      />
      <AvatarFallback>{ana.initials}</AvatarFallback>
    </Avatar>
  ),
  play: async ({ args, canvas }) => {
    await waitFor(() =>
      expect(args.onLoadingStatusChange).toHaveBeenLastCalledWith('loaded'),
    )
    await expect(args.onLoadingStatusChange).not.toHaveBeenCalledWith('error')
    await expect(canvas.getByRole('img', { name: ana.name })).toBeVisible()
  },
}

export const KeptBrokenImageStaysHidden: Story = {
  args: { onLoadingStatusChange: fn() },
  render: ({ onLoadingStatusChange, ...args }) => (
    <Avatar {...args}>
      <AvatarImage
        alt={ana.name}
        keepMounted
        onLoadingStatusChange={onLoadingStatusChange}
        src={brokenPhoto}
      />
      <AvatarFallback>{ana.initials}</AvatarFallback>
    </Avatar>
  ),
  play: async ({ args, canvas, canvasElement }) => {
    await waitFor(() =>
      expect(args.onLoadingStatusChange).toHaveBeenLastCalledWith('error'),
    )
    const image = canvasElement.querySelector('img') as HTMLElement
    await expect(image).toHaveAttribute('data-error')
    await expect(isInaccessible(image)).toBe(true)
    await expect(image).not.toBeVisible()
    await expect(canvas.getByText(ana.initials)).toBeVisible()
  },
}

export const FallbackWaitsForItsDelay: Story = {
  args: {
    children: <AvatarFallback delay={1500}>{ana.initials}</AvatarFallback>,
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText(ana.initials)).toBeNull()
    await expect(
      await canvas.findByText(ana.initials, undefined, { timeout: 3000 }),
    ).toBeVisible()
  },
}

export const RenderedAsButtonIsReachableByTab: Story = {
  args: { 'aria-label': ana.name, render: <button type="button" /> },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: ana.name })).toHaveFocus()
  },
}

export const RenderedAsButtonCallsOnClick: Story = {
  args: {
    'aria-label': ana.name,
    onClick: fn(),
    render: <button type="button" />,
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: ana.name }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}
