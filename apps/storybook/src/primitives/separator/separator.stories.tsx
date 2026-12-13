import type { Meta, StoryObj } from '@storybook/react-vite'
import { Separator } from '@tc96/primitives/separator'
import { expect, within } from 'storybook/test'

const rowOf = (separator: HTMLElement) => {
  const row = separator.parentElement
  if (!row) throw new Error('The separator has no parent row.')
  return row
}

const tokenColor = (container: HTMLElement, token: string) => {
  const probe = document.createElement('div')
  probe.style.backgroundColor = `var(${token})`
  container.append(probe)
  const color = getComputedStyle(probe).backgroundColor
  probe.remove()
  return color
}

const meta = {
  args: { orientation: 'horizontal' },
  component: Separator,
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  render: (args) => (
    <div
      className={
        args.orientation === 'vertical'
          ? 'flex items-center gap-4 text-sm'
          : 'flex flex-col gap-4 text-sm'
      }
    >
      <div>First group</div>
      <Separator {...args} />
      <div>Second group</div>
    </div>
  ),
  title: 'Primitives/Separator',
} satisfies Meta<typeof Separator>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement, step }) => {
    const separator = within(canvasElement).getByRole('separator')

    await step('It has the separator role', async () => {
      await expect(separator).toHaveAttribute('aria-orientation', 'horizontal')
    })

    await step('It fills the width of its parent', async () => {
      const line = separator.getBoundingClientRect()
      const row = rowOf(separator).getBoundingClientRect()
      await expect(line.height).toBe(1)
      await expect(row.width).toBeGreaterThan(0)
      await expect(line.width).toBe(row.width)
    })
  },
}

export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => (
    <div className="flex h-12 items-center gap-4 text-sm">
      <span>First group</span>
      <Separator {...args} />
      <span>Second group</span>
    </div>
  ),
  play: async ({ canvasElement, step }) => {
    const separator = within(canvasElement).getByRole('separator')

    await step('It reports its orientation', async () => {
      await expect(separator).toHaveAttribute('aria-orientation', 'vertical')
      await expect(separator).toHaveAttribute('data-orientation', 'vertical')
    })

    await step('It stretches to the height of the row', async () => {
      const line = separator.getBoundingClientRect()
      await expect(line.width).toBe(1)
      await expect(line.height).toBe(48)
    })
  },
}

export const FixedHeight: Story = {
  args: { className: 'h-4', orientation: 'vertical' },
  render: (args) => (
    <div className="flex h-12 items-center gap-4 text-sm">
      <span>First group</span>
      <Separator {...args} />
      <span>Second group</span>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const separator = within(canvasElement).getByRole('separator')
    const line = separator.getBoundingClientRect()
    const row = rowOf(separator).getBoundingClientRect()
    await expect(line.height).toBe(16)
    await expect(line.top - row.top).toBe(16)
  },
}

export const CustomColor: Story = {
  args: { className: 'bg-input' },
  render: (args) => <Separator {...args} />,
  play: async ({ canvasElement }) => {
    const separator = within(canvasElement).getByRole('separator')
    const input = tokenColor(canvasElement, '--input')
    const border = tokenColor(canvasElement, '--border')
    await expect(input).not.toBe(border)
    await expect(getComputedStyle(separator).backgroundColor).toBe(input)
  },
}

export const SectionAboveRow: Story = {
  render: () => (
    <div className="flex flex-col gap-4 text-sm">
      <div className="flex flex-col gap-1">
        <span className="font-medium">Section title</span>
        <span className="text-muted-foreground">Section description</span>
      </div>
      <Separator />
      <div className="flex items-center gap-4 text-sm">
        <div>First group</div>
        <Separator orientation="vertical" />
        <div>Second group</div>
      </div>
    </div>
  ),
}
