import type { Meta, StoryObj } from '@storybook/react-vite'
import { Container } from '@tc96/primitives/container'
import { expect } from 'storybook/test'

const sizes = ['sm', 'md', 'lg', 'xl', 'full'] as const

const maxWidths = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  full: '100%',
} as const

const meta = {
  title: 'Primitives/Container',
  component: Container,
  args: {
    children: (
      <div className="rounded-md border border-border bg-card px-3 py-2 text-card-foreground text-sm">
        Content
      </div>
    ),
  },
  argTypes: {
    size: { control: 'select', options: sizes },
    render: { control: false },
  },
  parameters: {
    controls: { include: ['size', 'padded'] },
    docs: {
      description: {
        component:
          'Centers its content and limits its width. Use it to hold the content of a page. To lay items out inside it, use Stack or Grid.',
      },
    },
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <div className="border border-border border-dashed py-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Container>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {
  args: { 'aria-label': 'Content area', role: 'group' },
  play: async ({ canvas }) => {
    const style = getComputedStyle(
      canvas.getByRole('group', { name: 'Content area' }),
    )

    await expect(style.maxWidth).toBe(maxWidths.lg)
    await expect(style.paddingLeft).not.toBe('0px')
  },
}

export const Sizes: Story = {
  render: (args) => (
    <div className="grid gap-4">
      {sizes.map((size) => (
        <Container
          {...args}
          aria-label={size}
          key={size}
          role="group"
          size={size}
        >
          <div className="rounded-md border border-border bg-card px-3 py-2 text-card-foreground text-sm">
            {size}
          </div>
        </Container>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const size of sizes) {
      const style = getComputedStyle(canvas.getByRole('group', { name: size }))

      await expect(style.maxWidth).toBe(maxWidths[size])
    }
  },
}

export const States: Story = {
  render: (args) => (
    <div className="grid gap-4">
      {[true, false].map((padded) => (
        <Container
          {...args}
          aria-label={padded ? 'padded' : 'not padded'}
          key={String(padded)}
          padded={padded}
          role="group"
        >
          <div className="rounded-md border border-border bg-card px-3 py-2 text-card-foreground text-sm">
            {padded ? 'padded' : 'not padded'}
          </div>
        </Container>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const padded = getComputedStyle(
      canvas.getByRole('group', { name: 'padded' }),
    )
    const flush = getComputedStyle(
      canvas.getByRole('group', { name: 'not padded' }),
    )

    await expect(padded.paddingLeft).not.toBe('0px')
    await expect(padded.paddingRight).not.toBe('0px')
    await expect(flush.paddingLeft).toBe('0px')
    await expect(flush.paddingRight).toBe('0px')
  },
}
