import { CheckIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@tc96/primitives/input-group'
import { Spinner } from '@tc96/primitives/spinner'
import { expect, within } from 'storybook/test'

const meta = {
  component: Spinner,
  parameters: { layout: 'centered' },
  title: 'Primitives/Spinner',
} satisfies Meta<typeof Spinner>

export default meta

type Story = StoryObj<typeof meta>

const getSvg = (canvasElement: HTMLElement) => {
  const svg = canvasElement.querySelector('svg')
  if (!(svg instanceof SVGSVGElement))
    throw new Error('The spinner did not render.')
  return svg
}

export const Default: Story = {}

export const Small: Story = {
  args: { className: 'size-4' },
}

export const Large: Story = {
  args: { className: 'size-8' },
}

export const BesideLabel: Story = {
  render: () => (
    <p className="flex items-center gap-2 text-sm">
      <Spinner aria-hidden="true" />
      Label
    </p>
  ),
}

export const InInputAddon: Story = {
  render: () => (
    <div className="w-80">
      <InputGroup>
        <InputGroupInput aria-label="Input" type="search" />
        <InputGroupAddon align="inline-end">
          <Spinner />
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
}

export const InPlaceOfContent: Story = {
  render: () => (
    <div className="flex h-40 w-80 items-center justify-center rounded-lg border">
      <Spinner />
    </div>
  ),
}

export const AnnouncedAsStatus: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <Spinner />,
  play: async ({ canvasElement }) => {
    const status = within(canvasElement).getByRole('status', {
      name: 'Loading',
    })
    await expect(status).toBe(getSvg(canvasElement))
  },
}

export const NamedByLabel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <Spinner aria-label="Loading invoices" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('status', { name: 'Loading invoices' })).toBe(
      getSvg(canvasElement),
    )
    await expect(
      canvas.queryByRole('status', { name: 'Loading' }),
    ).not.toBeInTheDocument()
  },
}

export const Spins: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <Spinner />,
  play: async ({ canvasElement }) => {
    const style = getComputedStyle(getSvg(canvasElement))
    await expect(style.animationName).toBe('spin')
    await expect(style.animationDuration).toBe('1s')
    await expect(style.animationTimingFunction).toBe('linear')
    await expect(style.animationIterationCount).toBe('infinite')
  },
}

export const DefaultSize: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <Spinner />,
  play: async ({ canvasElement }) => {
    const { height, width } = getSvg(canvasElement).getBoundingClientRect()
    await expect(width).toBe(24)
    await expect(height).toBe(24)
  },
}

export const SizeClassMergesWithSpin: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <Spinner className="size-5" />,
  play: async ({ canvasElement }) => {
    const svg = getSvg(canvasElement)
    await expect(svg).toHaveClass('animate-spin', 'size-5')
    const { height, width } = svg.getBoundingClientRect()
    await expect(width).toBe(20)
    await expect(height).toBe(20)
  },
}

export const SizedByParent: Story = {
  tags: ['!dev', '!autodocs'],
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  render: () => (
    <div className="flex gap-2">
      <Button loading type="button">
        Save changes
      </Button>
      <Button type="button" variant="outline">
        <CheckIcon aria-hidden="true" />
        Saved
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(window.innerWidth).toBeLessThan(640)
    const spinner = within(
      canvas.getByRole('button', { name: /^Save changes/ }),
    ).getByRole('status', { name: 'Loading' })
    const icon = canvas
      .getByRole('button', { name: 'Saved' })
      .querySelector('svg')
    const spinnerBox = spinner.getBoundingClientRect()
    const iconBox = icon?.getBoundingClientRect()
    await expect(spinnerBox.width).toBe(18)
    await expect(spinnerBox.width).toBe(iconBox?.width)
    await expect(spinnerBox.height).toBe(iconBox?.height)
  },
}

export const FollowsTextColor: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <p className="text-destructive-foreground">
      <Spinner />
    </p>
  ),
  play: async ({ canvasElement }) => {
    const text = canvasElement.querySelector('p')
    if (!(text instanceof HTMLElement))
      throw new Error('The wrapper did not render.')
    const textColor = getComputedStyle(text).color
    await expect(textColor).not.toBe(getComputedStyle(canvasElement).color)
    await expect(getComputedStyle(getSvg(canvasElement)).fill).toBe(textColor)
  },
}
