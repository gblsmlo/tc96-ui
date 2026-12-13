import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@tc96/primitives/avatar'
import {
  expect,
  fn,
  isInaccessible,
  userEvent,
  waitFor,
  within,
} from 'storybook/test'
import { ana, brokenPhoto, bruno, carla } from './avatar-images.ts'
import { type AvatarSizeName, avatarSizeClasses } from './avatar-variants.ts'

const onLoadingStatusChange = fn()

const resetLoadingStatus = () => {
  onLoadingStatusChange.mockClear()
}

const meta = {
  args: {
    children: (
      <>
        <AvatarImage alt={ana.name} src={ana.photo} />
        <AvatarFallback>{ana.initials}</AvatarFallback>
      </>
    ),
  },
  argTypes: { children: { control: false }, render: { control: false } },
  component: Avatar,
  parameters: { layout: 'centered' },
  subcomponents: {
    AvatarFallback,
    AvatarGroup,
    AvatarGroupCount,
    AvatarImage,
  },
  title: 'Primitives/Avatar',
} satisfies Meta<typeof Avatar>

export default meta

type Story = StoryObj<typeof meta>

const initialsOnly = <AvatarFallback>{ana.initials}</AvatarFallback>

const avatarIn = (canvasElement: HTMLElement) => {
  const avatar = canvasElement.querySelector('[data-slot="avatar"]')
  if (!(avatar instanceof HTMLElement))
    throw new Error('The avatar did not render.')
  return avatar
}

const groupIn = (canvasElement: HTMLElement) => {
  const group = canvasElement.querySelector('[data-slot="avatar-group"]')
  if (!(group instanceof HTMLElement))
    throw new Error('The avatar group did not render.')
  return [group, [...group.children] as HTMLElement[]] as const
}

const sized = (
  size: Exclude<AvatarSizeName, '32px'>,
  pixels: number,
  fontSize: string,
): Story => ({
  args: { children: initialsOnly, className: avatarSizeClasses[size] },
  play: async ({ canvasElement }) => {
    const avatar = avatarIn(canvasElement)
    const { height, width } = avatar.getBoundingClientRect()
    await expect(width).toBe(pixels)
    await expect(height).toBe(pixels)
    await expect(getComputedStyle(avatar).fontSize).toBe(fontSize)
  },
})

const OverlappingGroup = ({
  count = false,
  topmost,
}: {
  count?: boolean
  topmost?: 'first' | 'last'
}) => (
  <AvatarGroup topmost={topmost}>
    {[ana, bruno, carla].map((person) => (
      <Avatar key={person.name}>
        <AvatarImage alt={person.name} src={person.photo} />
        <AvatarFallback>{person.initials}</AvatarFallback>
      </Avatar>
    ))}
    {count ? <AvatarGroupCount>+3</AvatarGroupCount> : null}
  </AvatarGroup>
)

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const image = await canvas.findByRole('img', { name: ana.name })
    await waitFor(() => expect(canvas.queryByText(ana.initials)).toBeNull())
    const avatarBox = avatarIn(canvasElement).getBoundingClientRect()
    const imageBox = image.getBoundingClientRect()
    await expect(imageBox.width).toBe(avatarBox.width)
    await expect(imageBox.height).toBe(avatarBox.height)
  },
}

export const Initials: Story = {
  args: { children: initialsOnly },
  play: async ({ canvasElement }) => {
    const avatar = avatarIn(canvasElement)
    const fallback = within(canvasElement).getByText(ana.initials)
    await expect(avatar.tagName).toBe('SPAN')
    await expect(fallback).toHaveAttribute('data-slot', 'avatar-fallback')
    await expect(canvasElement.querySelector('img')).toBeNull()
    const { height, width } = avatar.getBoundingClientRect()
    await expect(width).toBe(32)
    await expect(height).toBe(32)
    await expect(getComputedStyle(avatar).fontSize).toBe('12px')
    await expect(fallback.getBoundingClientRect().width).toBe(width)
  },
}

export const Size16 = sized('16px', 16, '6px')

export const Size24 = sized('24px', 24, '9px')

export const Size40 = sized('40px', 40, '15px')

export const Size48 = sized('48px', 48, '18px')

export const LoadingStatus: Story = {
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
  beforeEach: resetLoadingStatus,
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(onLoadingStatusChange).toHaveBeenLastCalledWith('loaded'),
    )
    await expect(onLoadingStatusChange).not.toHaveBeenCalledWith('error')
    await expect(
      within(canvasElement).getByRole('img', { name: ana.name }),
    ).toBeVisible()
  },
}

export const KeepMountedOnError: Story = {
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
  beforeEach: resetLoadingStatus,
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(onLoadingStatusChange).toHaveBeenLastCalledWith('error'),
    )
    const image = canvasElement.querySelector('img') as HTMLElement
    await expect(image).toHaveAttribute('data-error')
    await expect(isInaccessible(image)).toBe(true)
    await expect(image).not.toBeVisible()
    await expect(within(canvasElement).getByText(ana.initials)).toBeVisible()
  },
}

export const FallbackDelay: Story = {
  args: {
    children: <AvatarFallback delay={1500}>{ana.initials}</AvatarFallback>,
  },
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.queryByText(ana.initials)).toBeNull()
    await expect(
      await canvas.findByText(ana.initials, undefined, { timeout: 3000 }),
    ).toBeVisible()
  },
}

export const AsButton: Story = {
  args: {
    'aria-label': ana.name,
    onClick: fn(),
    render: <button type="button" />,
  },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button', {
      name: ana.name,
    })
    await expect(button).toHaveAttribute('data-slot', 'avatar')
    await userEvent.tab()
    await expect(button).toHaveFocus()
    await userEvent.click(button)
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}

export const Group: Story = {
  render: () => <OverlappingGroup />,
  play: async ({ canvasElement }) => {
    const [group, avatars] = groupIn(canvasElement)
    await expect(group).toHaveAttribute('data-topmost', 'first')
    await expect(avatars).toHaveLength(3)
    const [first, second, third] = avatars.map((avatar) =>
      avatar.getBoundingClientRect(),
    )
    await expect((first?.right ?? 0) - (second?.left ?? 0)).toBeCloseTo(9.6, 1)
    await expect((second?.right ?? 0) - (third?.left ?? 0)).toBeCloseTo(9.6, 1)
    const masks = avatars.map((avatar) => getComputedStyle(avatar).maskImage)
    await expect(masks[0]).toBe('none')
    await expect(masks[1]).not.toBe('none')
    await expect(masks[2]).not.toBe('none')
  },
}

export const GroupLastOnTop: Story = {
  render: () => <OverlappingGroup topmost="last" />,
  play: async ({ canvasElement }) => {
    const [group, avatars] = groupIn(canvasElement)
    await expect(group).toHaveAttribute('data-topmost', 'last')
    const masks = avatars.map((avatar) => getComputedStyle(avatar).maskImage)
    await expect(masks[0]).not.toBe('none')
    await expect(masks[1]).not.toBe('none')
    await expect(masks[2]).toBe('none')
  },
}

export const GroupCount: Story = {
  render: () => <OverlappingGroup count />,
  play: async ({ canvasElement }) => {
    const [, avatars] = groupIn(canvasElement)
    const count = avatars.at(-1)
    await expect(count).toHaveAttribute('data-slot', 'avatar-group-count')
    await expect(count).toHaveTextContent('+3')
    const countBox = count?.getBoundingClientRect()
    const firstBox = avatars[0]?.getBoundingClientRect()
    await expect(countBox?.width).toBe(firstBox?.width)
    await expect(countBox?.height).toBe(firstBox?.height)
  },
}
