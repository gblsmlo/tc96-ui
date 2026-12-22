import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card, CardHeader, CardTitle } from '@tc96/primitives/card'
import { expect, within } from 'storybook/test'
import { resolvedStyle } from '../shared/theme-shapes.tsx'

const meta = {
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Foundations/Surfaces',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

const surfaces = [
  {
    className: 'border bg-background text-foreground',
    foreground: 'foreground',
    label: 'Background',
    surface: 'background',
    use: 'The page',
  },
  {
    className: 'border bg-muted text-muted-foreground',
    foreground: 'muted-foreground',
    label: 'Muted',
    surface: 'muted',
    use: 'Subdued areas, placeholders',
  },
  {
    className:
      'border bg-card text-card-foreground shadow-(shadow:--card-shadow)',
    foreground: 'card-foreground',
    label: 'Card',
    shadow: 'card-shadow',
    surface: 'card',
    use: 'Cards, frames, tables',
  },
  {
    className:
      'border bg-popover text-popover-foreground shadow-(shadow:--popover-shadow)',
    foreground: 'popover-foreground',
    label: 'Popover',
    shadow: 'popover-shadow',
    surface: 'popover',
    use: 'Menus, dialogs, toasts',
  },
  {
    className:
      'border border-sidebar-border bg-sidebar text-sidebar-foreground shadow-(shadow:--sidebar-shadow)',
    foreground: 'sidebar-foreground',
    label: 'Sidebar',
    shadow: 'sidebar-shadow',
    surface: 'sidebar',
    use: 'The app sidebar',
  },
] as const

function Surface({
  className,
  foreground,
  label,
  shadow,
  surface,
  use,
}: Readonly<{
  className: string
  foreground: string
  label: string
  shadow?: string
  surface: string
  use: string
}>) {
  return (
    <figure className="m-0 flex flex-col gap-2">
      <div
        className={`flex h-24 flex-col justify-between rounded-lg p-3 ${className}`}
        data-foreground={foreground}
        data-shadow={shadow}
        data-slot="surface"
        data-surface={surface}
      >
        <span className="font-medium text-sm">{label}</span>
        <span className="text-xs">{use}</span>
      </div>
      <figcaption className="flex flex-col font-mono text-muted-foreground text-xs">
        <span>--{surface}</span>
        <span>--{foreground}</span>
        <span>{shadow ? `--${shadow}` : 'no shadow'}</span>
      </figcaption>
    </figure>
  )
}

const surfacesOf = (canvasElement: HTMLElement) => [
  ...canvasElement.querySelectorAll<HTMLElement>('[data-slot="surface"]'),
]

export const Example: Story = {
  render: () => (
    <div className="grid w-full max-w-3xl grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-6 p-6">
      {surfaces.map((surface) => (
        <Surface key={surface.surface} {...surface} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const shapes = surfacesOf(canvasElement)
    await expect(shapes).toHaveLength(surfaces.length)
    for (const shape of shapes) {
      const context = shape.parentElement as Element
      const style = getComputedStyle(shape)
      const { foreground, shadow, surface } = shape.dataset
      await expect(style.backgroundColor).toBe(
        resolvedStyle(context, 'background-color', `var(--${surface})`),
      )
      await expect(style.color).toBe(
        resolvedStyle(context, 'color', `var(--${foreground})`),
      )
      if (!shadow) await expect(style.boxShadow).toBe('none')
      else
        await expect(style.boxShadow).toContain(
          resolvedStyle(context, 'box-shadow', `var(--${shadow})`),
        )
    }
  },
}

export const ComponentOverride: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-6 p-6">
      <Card>
        <CardHeader>
          <CardTitle>Themed</CardTitle>
        </CardHeader>
      </Card>
      <Card className="shadow-none">
        <CardHeader>
          <CardTitle>Flat</CardTitle>
        </CardHeader>
      </Card>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const themed = canvas.getByText('Themed').closest('[data-slot="card"]')
    const flat = canvas.getByText('Flat').closest('[data-slot="card"]')
    if (!themed || !flat) throw new Error('Missing cards')
    const cardShadow = resolvedStyle(themed, 'box-shadow', 'var(--card-shadow)')
    await expect(getComputedStyle(themed).boxShadow).toContain(cardShadow)
    await expect(getComputedStyle(themed, '::before').boxShadow).toBe('none')
    await expect(flat.className).not.toContain('--card-shadow')
    await expect(getComputedStyle(flat).boxShadow).not.toContain(cardShadow)
  },
}
