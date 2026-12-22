import type { Meta, StoryObj } from '@storybook/react-vite'
import { layers } from '@tc96/tokens'
import { expect } from 'storybook/test'

const meta = {
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Foundations/Layers',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

const stack = [
  {
    className: 'z-0 bg-background text-foreground',
    label: 'Content',
    token: 'content',
    value: '0',
  },
  {
    className:
      'z-overlay translate-x-12 translate-y-10 bg-popover text-popover-foreground shadow-(shadow:--popover-shadow)',
    label: 'z-overlay',
    token: 'overlay',
    value: layers.overlay,
  },
  {
    className:
      'z-toast translate-x-24 translate-y-20 bg-popover text-popover-foreground shadow-(shadow:--popover-shadow)',
    label: 'z-toast',
    token: 'toast',
    value: layers.toast,
  },
] as const

export const Example: Story = {
  render: () => (
    <div className="relative h-56 w-80 isolate">
      {stack.map(({ className, label, token, value }) => (
        <div
          className={`absolute inset-x-0 top-0 flex h-28 w-52 flex-col justify-between rounded-lg border p-3 ${className}`}
          data-slot="layer"
          data-token={token}
          key={token}
        >
          <span className="font-medium text-sm">{label}</span>
          <code className="text-muted-foreground text-xs">z-index {value}</code>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const shapes = [
      ...canvasElement.querySelectorAll<HTMLElement>('[data-slot="layer"]'),
    ]
    await expect(shapes).toHaveLength(stack.length)
    for (const { token, value } of stack) {
      const shape = shapes.find((element) => element.dataset.token === token)
      if (!shape) throw new Error(`Missing ${token}`)
      await expect(getComputedStyle(shape).zIndex).toBe(value)
    }
  },
}
