import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Shape, ShapeGrid } from '../shared/theme-shapes.tsx'

const meta = {
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Foundations/Shadows',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

const scale = [
  { className: 'shadow-xs', token: 'shadow-xs' },
  { className: 'shadow-sm', token: 'shadow-sm' },
  { className: 'shadow-md', token: 'shadow-md' },
  { className: 'shadow-lg', token: 'shadow-lg' },
] as const

export const Example: Story = {
  render: () => (
    <ShapeGrid>
      {scale.map(({ className, token }) => (
        <Shape
          className={`rounded-lg border bg-card text-card-foreground ${className}`}
          key={token}
          label={className}
          token={token}
        />
      ))}
    </ShapeGrid>
  ),
  play: async ({ canvasElement }) => {
    const shapes = [
      ...canvasElement.querySelectorAll<HTMLElement>(
        '[data-slot="theme-shape"]',
      ),
    ]
    await expect(shapes).toHaveLength(scale.length)
    const shadows = shapes.map((shape) => getComputedStyle(shape).boxShadow)
    for (const shadow of shadows) await expect(shadow).not.toBe('none')
    await expect(new Set(shadows).size).toBe(scale.length)
  },
}
