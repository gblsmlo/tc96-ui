import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/ui/button'
import { PageWithoutSidebar } from '@tc96/ui/patterns'
import { Stack } from '@tc96/ui/stack'
import type { ReactNode } from 'react'
import { expect, within } from 'storybook/test'

const sizes = ['sm', 'md', 'lg', 'xl', 'full'] as const

const containerWidth = 1024

function Placeholder({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={`rounded-md border border-border bg-card px-3 py-2 text-card-foreground text-sm ${className}`}
    >
      {children}
    </div>
  )
}

const header = (
  <Placeholder>
    <h1>Page header</h1>
  </Placeholder>
)

const content = (
  <Stack align="start" className="py-4">
    <Placeholder className="w-full">Main content</Placeholder>
    <Button>Primary action</Button>
  </Stack>
)

const meta = {
  title: 'Patterns/Page/WithoutSidebar',
  component: PageWithoutSidebar,
  args: { children: content, header },
  argTypes: {
    size: { control: 'select', options: sizes },
    children: { control: false },
    header: { control: false },
  },
  parameters: {
    controls: { include: ['size'] },
    docs: {
      description: {
        component:
          'A full-height page with an optional header and its content centered in a Container. Use it for screens with no navigation of their own, such as a form or a report. For a page that navigates between sections, use PageWithSidebar.',
      },
      story: { height: '24rem', inline: false },
    },
    layout: 'fullscreen',
  },
} satisfies Meta<typeof PageWithoutSidebar>

export default meta

type Story = StoryObj<typeof meta>

const settleFocus = () => (document.activeElement as HTMLElement | null)?.blur()

export const Playground: Story = {
  play: async ({ canvas, step, userEvent }) => {
    const banner = canvas.getByRole('banner')
    const main = canvas.getByRole('main')

    await step('the header sits above the content', async () => {
      await expect(banner.getBoundingClientRect().bottom).toBeLessThanOrEqual(
        main.getBoundingClientRect().top,
      )
    })

    await step(
      'the content is centered and capped at the Container width',
      async () => {
        const box = main.getBoundingClientRect()

        await expect(box.width).toBe(containerWidth)
        await expect(box.left).toBe((window.innerWidth - containerWidth) / 2)
        await expect(banner.getBoundingClientRect().width).toBe(containerWidth)
      },
    )

    await step('the keyboard reaches the main content', async () => {
      await userEvent.tab()

      await expect(
        within(main).getByRole('button', { name: 'Primary action' }),
      ).toHaveFocus()
    })

    settleFocus()
  },
}

export const FullWidth: Story = {
  args: { size: 'full' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('main').getBoundingClientRect().width).toBe(
      window.innerWidth,
    )
  },
}
