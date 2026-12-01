import { CheckIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '@tc96/ui/badge'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import type { BadgeVariantName } from './badge-variants.ts'

const meta = {
  args: { children: 'Badge', size: 'default', variant: 'primary' },
  argTypes: { render: { control: false } },
  component: Badge,
  parameters: { layout: 'centered' },
  title: 'Primitives/Badge',
} satisfies Meta<typeof Badge>

export default meta

type Story = StoryObj<typeof meta>

type LookProperty = 'backgroundColor' | 'borderTopColor' | 'color'

type Look = Partial<Record<LookProperty, string>>

const tint = (token: string, percent: number) =>
  `color-mix(in oklab, var(${token}) ${percent}%, transparent)`

const statusLook = (token: string, dark: boolean): Look => ({
  backgroundColor: tint(token, dark ? 16 : 8),
  color: `var(${token}-foreground)`,
})

const looks: Record<
  Exclude<BadgeVariantName, 'primary'>,
  (dark: boolean) => Look
> = {
  destructive: () => ({
    backgroundColor: 'var(--destructive)',
    color: 'white',
  }),
  error: (dark) => statusLook('--destructive', dark),
  info: (dark) => statusLook('--info', dark),
  outline: (dark) => ({
    backgroundColor: dark ? tint('--input', 32) : 'var(--background)',
    borderTopColor: 'var(--input)',
    color: 'var(--foreground)',
  }),
  secondary: () => ({
    backgroundColor: 'var(--secondary)',
    color: 'var(--secondary-foreground)',
  }),
  success: (dark) => statusLook('--success', dark),
  warning: (dark) => statusLook('--warning', dark),
}

const resolvedInside = (
  host: HTMLElement,
  property: LookProperty,
  value: string,
) => {
  const probe = document.createElement('span')
  probe.style[property] = value
  host.append(probe)
  const resolved = getComputedStyle(probe)[property]
  probe.remove()
  return resolved
}

const colored = (variant: keyof typeof looks): Story => ({
  args: { variant },
  play: async ({ canvasElement }) => {
    const badge = within(canvasElement).getByText('Badge')
    const look = looks[variant](canvasElement.closest('.dark') !== null)
    for (const [property, value] of Object.entries(look) as [
      LookProperty,
      string,
    ][])
      await expect(getComputedStyle(badge)[property]).toBe(
        resolvedInside(canvasElement, property, value),
      )
  },
})

const iconSizedBy = (size: 'default' | 'large', pixels: number): Story => ({
  args: {
    children: (
      <>
        <CheckIcon aria-hidden="true" />
        Badge
      </>
    ),
    size,
  },
  play: async ({ canvasElement }) => {
    const badge = within(canvasElement).getByText('Badge')
    const icon = badge.querySelector('svg') as SVGElement
    const box = icon.getBoundingClientRect()
    await expect(box.width).toBe(pixels)
    await expect(box.height).toBe(pixels)
    await expect(getComputedStyle(icon).opacity).toBe('0.8')
  },
})

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const badge = within(canvasElement).getByText('Badge')
    await expect(badge.tagName).toBe('SPAN')
    await expect(badge).toHaveAttribute('data-slot', 'badge')
    await expect(getComputedStyle(badge).cursor).not.toBe('pointer')
    await expect(badge.getBoundingClientRect().height).toBe(20)
  },
}

export const Secondary = colored('secondary')

export const Outline = colored('outline')

export const Destructive = colored('destructive')

export const ErrorVariant = colored('error')

export const Info = colored('info')

export const Success = colored('success')

export const Warning = colored('warning')

export const Large: Story = {
  args: { size: 'large' },
  play: async ({ canvasElement }) => {
    const badge = within(canvasElement).getByText('Badge')
    await expect(badge.getBoundingClientRect().height).toBe(24)
  },
}

export const WithIcon = iconSizedBy('default', 12)

export const LargeWithIcon = iconSizedBy('large', 14)

export const RoundCount: Story = {
  args: { children: '7', className: 'rounded-full' },
  play: async ({ canvasElement }) => {
    const badge = within(canvasElement).getByText('7')
    const { height, width } = badge.getBoundingClientRect()
    await expect(width).toBeCloseTo(height, 0)
  },
}

export const AsLink: Story = {
  args: { render: (props) => <a {...props} href="#badge" /> },
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole('link', { name: 'Badge' })
    await expect(link).toHaveAttribute('data-slot', 'badge')
    await expect(getComputedStyle(link).cursor).toBe('pointer')
    await userEvent.tab()
    await expect(link).toHaveFocus()
    await waitFor(() =>
      expect(getComputedStyle(link).boxShadow).not.toBe('none'),
    )
  },
}

export const AsButton: Story = {
  args: { onClick: fn(), render: <button type="button" /> },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Badge' })
    await expect(button).toHaveAttribute('data-slot', 'badge')
    await userEvent.click(button)
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}

export const DisabledButton: Story = {
  args: { onClick: fn(), render: <button disabled type="button" /> },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Badge' })
    const style = getComputedStyle(button)
    await expect(style.opacity).toBe('0.64')
    await expect(style.pointerEvents).toBe('none')
    button.click()
    await expect(args.onClick).not.toHaveBeenCalled()
  },
}

const _releases = [
  { name: 'Billing export', status: 'Shipped', variant: 'success' },
  { name: 'Audit log', status: 'In review', variant: 'info' },
  { name: 'SSO settings', status: 'Blocked', variant: 'warning' },
  { name: 'Legacy import', status: 'Failed', variant: 'error' },
] as const
