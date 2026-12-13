import type { Meta, StoryObj } from '@storybook/react-vite'
import { Stack } from '@tc96/primitives/stack'
import type { ReactNode } from 'react'
import { expect, within } from 'storybook/test'

const directions = ['column', 'row'] as const
const gaps = ['0', '1', '2', '3', '4', '6', '8'] as const
const aligns = ['start', 'center', 'end', 'stretch', 'baseline'] as const
const justifies = ['start', 'center', 'end', 'between'] as const

const gapPixels = (gap: (typeof gaps)[number]) => `${Number(gap) * 4}px`

const flexKeywords = {
  start: 'flex-start',
  end: 'flex-end',
  between: 'space-between',
} as const

const toCss = (value: string) =>
  flexKeywords[value as keyof typeof flexKeywords] ?? value

function Placeholder({
  children,
  className = '',
  tall = false,
}: {
  children: ReactNode
  className?: string
  tall?: boolean
}) {
  return (
    <div
      className={`rounded-md border border-border bg-card px-3 text-card-foreground ${tall ? 'py-6 text-lg' : 'py-2 text-sm'} ${className}`}
    >
      {children}
    </div>
  )
}

const items = (
  <>
    <Placeholder>One</Placeholder>
    <Placeholder tall>Two</Placeholder>
    <Placeholder>Three</Placeholder>
  </>
)

const meta = {
  title: 'Primitives/Stack',
  component: Stack,
  args: { children: items },
  argTypes: {
    direction: { control: 'select', options: directions },
    gap: { control: 'select', options: gaps },
    align: { control: 'select', options: aligns },
    justify: { control: 'select', options: justifies },
    render: { control: false },
  },
  parameters: {
    controls: {
      include: ['direction', 'gap', 'align', 'justify', 'wrap'],
    },
    docs: {
      description: {
        component:
          'Lays its children in one direction with an even gap. Use it for a single row or column. For a grid of rows and columns, use Grid.',
      },
    },
  },
} satisfies Meta<typeof Stack>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {
  args: { 'aria-label': 'Items', className: 'size-full', role: 'group' },
  decorators: [
    (Story) => (
      <div className="h-56 w-96 max-w-full border border-border border-dashed p-2">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    const style = getComputedStyle(canvas.getByRole('group', { name: 'Items' }))

    await expect(style.display).toBe('flex')
    await expect(style.flexDirection).toBe('column')
    await expect(style.gap).toBe('8px')
  },
}

export const Directions: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-start gap-6">
      {directions.map((direction) => (
        <div className="grid gap-2" key={direction}>
          <p className="text-sm">{direction}</p>
          <Stack
            {...args}
            aria-label={direction}
            direction={direction}
            role="group"
          />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas, step }) => {
    const itemRects = (direction: (typeof directions)[number]) =>
      ['One', 'Two'].map((name) =>
        within(canvas.getByRole('group', { name: direction }))
          .getByText(name)
          .getBoundingClientRect(),
      )

    await step('column stacks the items downwards', async () => {
      const [first, second] = itemRects('column')

      await expect(second?.top).toBeGreaterThanOrEqual(first?.bottom ?? 0)
      await expect(second?.left).toBe(first?.left)
    })

    await step('row places the items side by side', async () => {
      const [first, second] = itemRects('row')

      await expect(second?.left).toBeGreaterThanOrEqual(first?.right ?? 0)
    })
  },
}

export const Gaps: Story = {
  render: (args) => (
    <div className="grid gap-4">
      {gaps.map((gap) => (
        <div className="grid gap-2" key={gap}>
          <p className="text-sm">{gap}</p>
          <Stack
            {...args}
            aria-label={`gap ${gap}`}
            direction="row"
            gap={gap}
            role="group"
          />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const gap of gaps) {
      const style = getComputedStyle(
        canvas.getByRole('group', { name: `gap ${gap}` }),
      )

      await expect(style.gap).toBe(gapPixels(gap))
    }
  },
}

export const Aligns: Story = {
  render: (args) => (
    <div className="grid gap-4">
      {aligns.map((align) => (
        <div className="grid gap-2" key={align}>
          <p className="text-sm">{align}</p>
          <Stack
            {...args}
            align={align}
            aria-label={`align ${align}`}
            className="h-28"
            direction="row"
            role="group"
          />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const align of aligns) {
      const style = getComputedStyle(
        canvas.getByRole('group', { name: `align ${align}` }),
      )

      await expect(style.alignItems).toBe(toCss(align))
    }
  },
}

export const Justifies: Story = {
  render: (args) => (
    <div className="grid w-md max-w-full gap-4">
      {justifies.map((justify) => (
        <div className="grid gap-2" key={justify}>
          <p className="text-sm">{justify}</p>
          <Stack
            {...args}
            aria-label={`justify ${justify}`}
            direction="row"
            justify={justify}
            role="group"
          />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const justify of justifies) {
      const style = getComputedStyle(
        canvas.getByRole('group', { name: `justify ${justify}` }),
      )

      await expect(style.justifyContent).toBe(toCss(justify))
    }
  },
}

export const States: Story = {
  render: (args) => (
    <div className="grid gap-4">
      {[false, true].map((wrap) => (
        <div className="grid gap-2" key={String(wrap)}>
          <p className="text-sm">{wrap ? 'wrap on' : 'wrap off'}</p>
          <div className="w-72 max-w-full border border-border border-dashed p-2">
            <Stack
              {...args}
              aria-label={wrap ? 'wrap on' : 'wrap off'}
              direction="row"
              role="group"
              wrap={wrap}
            >
              {[1, 2, 3, 4].map((number) => (
                <Placeholder className="w-24" key={number}>
                  Item {number}
                </Placeholder>
              ))}
            </Stack>
          </div>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const rowTops = (name: string) => {
      const group = canvas.getByRole('group', { name })
      return new Set(
        Array.from(group.children).map((child) =>
          Math.round(child.getBoundingClientRect().top),
        ),
      )
    }

    await expect(rowTops('wrap off').size).toBe(1)
    await expect(rowTops('wrap on').size).toBeGreaterThan(1)
  },
}

export const AsList: Story = {
  args: {
    render: <ul aria-label="Steps" />,
    children: (
      <>
        <li>
          <Placeholder>One</Placeholder>
        </li>
        <li>
          <Placeholder>Two</Placeholder>
        </li>
        <li>
          <Placeholder>Three</Placeholder>
        </li>
      </>
    ),
  },
  play: async ({ canvas }) => {
    const list = canvas.getByRole('list', { name: 'Steps' })

    await expect(list.tagName).toBe('UL')
    await expect(getComputedStyle(list).display).toBe('flex')
    await expect(within(list).getAllByRole('listitem')).toHaveLength(3)
  },
}
