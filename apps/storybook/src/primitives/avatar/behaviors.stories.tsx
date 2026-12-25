import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  type AvatarPrimitive,
} from '@tc96/primitives/avatar'
import { expect, fn, isInaccessible, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  AvatarSizeRow,
  AvatarsAroundTheInitialsFloor,
  ana,
  avatarArgs,
  avatarSizeRows,
  brokenPhoto,
  initialsOnly,
} from './avatar-fixtures.tsx'

type AvatarBehaviorArgs = {
  'data-testid'?: string
  onLoadingStatusChange?: AvatarPrimitive.Image.Props['onLoadingStatusChange']
}

const meta = preview.type<{ args: AvatarBehaviorArgs }>().meta({
  title: 'Primitives/Avatar/Behaviors',
  component: Avatar,
  tags: ['!autodocs'],
  args: { ...avatarArgs, 'data-testid': 'avatar' },
  argTypes: { children: { control: false }, render: { control: false } },
})

export const ImageReplacesTheFallbackOnceLoaded = meta.story({
  play: async ({ canvas }) => {
    const image = await canvas.findByRole('img', { name: ana.name })
    const avatarBox = canvas.getByTestId('avatar').getBoundingClientRect()
    const imageBox = image.getBoundingClientRect()
    await expect(imageBox.width).toBe(avatarBox.width)
    await expect(imageBox.height).toBe(avatarBox.height)
    await waitFor(() => expect(canvas.queryByText(ana.initials)).toBeNull())
  },
})

export const FallbackShowsWhenTheImageFails = meta.story({
  args: { onLoadingStatusChange: fn() },
  render: ({ onLoadingStatusChange, ...args }) => (
    <Avatar {...args}>
      <AvatarImage
        alt={ana.name}
        onLoadingStatusChange={onLoadingStatusChange}
        src={brokenPhoto}
      />
      <AvatarFallback>{ana.initials}</AvatarFallback>
    </Avatar>
  ),
  play: async ({ args, canvas }) => {
    await waitFor(() =>
      expect(args.onLoadingStatusChange).toHaveBeenLastCalledWith('error'),
    )
    await expect(canvas.queryByRole('img', { name: ana.name })).toBeNull()
    await expect(canvas.getByText(ana.initials)).toBeVisible()
  },
})

export const MeasuresThirtyTwoPixelsByDefault = meta.story({
  args: { children: initialsOnly },
  play: async ({ canvas }) => {
    const { height, width } = canvas
      .getByTestId('avatar')
      .getBoundingClientRect()
    await expect(width).toBe(32)
    await expect(height).toBe(32)
  },
})

export const FallbackFillsTheAvatar = meta.story({
  args: {
    children: (
      <AvatarFallback data-testid="fallback">{ana.initials}</AvatarFallback>
    ),
  },
  play: async ({ canvas }) => {
    const avatar = canvas.getByTestId('avatar').getBoundingClientRect()
    const fallback = canvas.getByTestId('fallback').getBoundingClientRect()
    await expect(fallback.height).toBe(avatar.height)
    await expect(fallback.width).toBe(avatar.width)
  },
})

export const EachSizeMeasuresItsPixels = meta.story({
  render: () => <AvatarSizeRow />,
  play: async ({ canvas }) => {
    const boxes = avatarSizeRows.map(({ size }) => {
      const { height, width } = canvas.getByTestId(size).getBoundingClientRect()
      return [width, height]
    })
    await expect(boxes).toEqual(
      avatarSizeRows.map(({ pixels }) => [pixels, pixels]),
    )
  },
})

export const ShowsOneLetterUpToTheSmallSize = meta.story({
  render: () => <AvatarSizeRow />,
  play: async ({ canvas }) => {
    const secondLetterShows = avatarSizeRows.map(({ size }) => {
      const initials = within(canvas.getByTestId(size)).getByText(ana.initials)
      const range = document.createRange()
      range.setStart(initials.firstChild as Text, 1)
      range.setEnd(initials.firstChild as Text, 2)
      return range.getBoundingClientRect().width > 0
    })
    await expect(secondLetterShows).toEqual(
      avatarSizeRows.map(({ pixels }) => pixels > 24),
    )
  },
})

export const InitialsStopShrinkingBelowTheSmallSize = meta.story({
  render: () => <AvatarsAroundTheInitialsFloor />,
  play: async ({ canvas }) => {
    const small = canvas.getByTestId('small-initials').getBoundingClientRect()
    const tiny = canvas.getByTestId('tiny-initials').getBoundingClientRect()
    await expect(tiny.width).toBeCloseTo(small.width, 1)
  },
})

export const ReportsTheLoadedStatus = meta.story({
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
    await expect(
      await canvas.findByRole('img', { name: ana.name }),
    ).toBeVisible()
    await expect(args.onLoadingStatusChange).not.toHaveBeenCalledWith('error')
    await waitFor(() =>
      expect(args.onLoadingStatusChange).toHaveBeenLastCalledWith('loaded'),
    )
  },
})

export const KeptBrokenImageStaysHidden = meta.story({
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
  play: async ({ args, canvas }) => {
    await waitFor(() =>
      expect(args.onLoadingStatusChange).toHaveBeenLastCalledWith('error'),
    )
    const image = canvas.getByAltText(ana.name)
    await expect(canvas.getByText(ana.initials)).toBeVisible()
    await expect(isInaccessible(image)).toBe(true)
    await expect(image).not.toBeVisible()
  },
})

export const FallbackWaitsForItsDelay = meta.story({
  args: {
    children: <AvatarFallback delay={1500}>{ana.initials}</AvatarFallback>,
  },
  play: async ({ canvas }) => {
    const beforeTheDelay = canvas.queryByText(ana.initials)
    await expect(
      await canvas.findByText(ana.initials, undefined, { timeout: 3000 }),
    ).toBeVisible()
    await expect(beforeTheDelay).toBeNull()
  },
})

export const RenderedAsButtonIsReachableByTab = meta.story({
  args: { 'aria-label': ana.name, render: <button type="button" /> },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: ana.name })).toHaveFocus()
  },
})

export const RenderedAsButtonCallsOnClick = meta.story({
  args: {
    'aria-label': ana.name,
    onClick: fn(),
    render: <button type="button" />,
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: ana.name }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})
