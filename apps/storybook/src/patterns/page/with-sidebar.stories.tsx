import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/ui/button'
import { PageWithSidebar } from '@tc96/ui/patterns'
import { Stack } from '@tc96/ui/stack'
import type { ReactNode } from 'react'
import { expect, fn, waitFor, within } from 'storybook/test'

const sides = ['left', 'right'] as const

const sidebarWidth = 256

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

const sidebar = (
  <Stack className="p-2" render={<nav aria-label="Sections" />}>
    <Placeholder>
      <a href="#overview">Overview</a>
    </Placeholder>
    <Placeholder>
      <a href="#reports">Reports</a>
    </Placeholder>
  </Stack>
)

const header = (
  <Placeholder>
    <h1>Page header</h1>
  </Placeholder>
)

const content = (
  <Stack align="start" className="p-4">
    <Placeholder>Main content</Placeholder>
    <Button>Primary action</Button>
  </Stack>
)

const rows = Array.from({ length: 40 }, (_, index) => index + 1)

const longContent = (
  <Stack align="start" className="p-4">
    {rows.map((row) => (
      <Placeholder className="w-full" key={row}>
        Row {row}
      </Placeholder>
    ))}
    <Button>Last action</Button>
  </Stack>
)

const meta = {
  title: 'Patterns/Page/WithSidebar',
  component: PageWithSidebar,
  args: { children: content, header, sidebar },
  argTypes: {
    sidebarSide: { control: 'select', options: sides },
    children: { control: false },
    header: { control: false },
    sidebar: { control: false },
  },
  parameters: {
    controls: { include: ['sidebarSide'] },
    docs: {
      description: {
        component:
          'A full-height page with a collapsible sidebar beside the main content. Use it for screens that navigate between sections. For a page without a sidebar, use PageWithoutSidebar.',
      },
      story: { height: '28rem', inline: false },
    },
    layout: 'fullscreen',
  },
} satisfies Meta<typeof PageWithSidebar>

export default meta

type Story = StoryObj<typeof meta>

const regions = (canvas: ReturnType<typeof within>) => ({
  main: canvas.getByRole('main'),
  sidebar: canvas.getByRole('complementary', { hidden: true }),
  toggle: canvas.getByRole('button', { name: 'Toggle Sidebar' }),
})

const settleFocus = () => (document.activeElement as HTMLElement | null)?.blur()

export const Playground: Story = {
  play: async ({ canvas, step, userEvent }) => {
    const { main, sidebar, toggle } = regions(canvas)

    await step('the toggle collapses the sidebar', async () => {
      await expect(sidebar.getBoundingClientRect().left).toBe(0)
      await expect(main.getBoundingClientRect().left).toBe(sidebarWidth)

      await userEvent.click(toggle)

      await waitFor(() =>
        expect(sidebar.getBoundingClientRect().right).toBeLessThanOrEqual(0),
      )
      await waitFor(() => expect(main.getBoundingClientRect().left).toBe(0))
    })

    await step('the toggle expands it again', async () => {
      await userEvent.click(toggle)

      await waitFor(() => expect(sidebar.getBoundingClientRect().left).toBe(0))
      await waitFor(() =>
        expect(main.getBoundingClientRect().left).toBe(sidebarWidth),
      )
    })

    await step(
      'the keyboard goes from the toggle to the main content',
      async () => {
        toggle.focus()
        await userEvent.tab()

        await expect(
          within(main).getByRole('button', { name: 'Primary action' }),
        ).toHaveFocus()
      },
    )

    settleFocus()
  },
}

export const Collapsed: Story = {
  args: { defaultSidebarOpen: false },
  play: async ({ canvas, step, userEvent }) => {
    const { main, sidebar, toggle } = regions(canvas)

    await step(
      'the sidebar is out of view and the main content fills the page',
      async () => {
        await expect(sidebar.getBoundingClientRect().right).toBeLessThanOrEqual(
          0,
        )
        await expect(main.getBoundingClientRect().left).toBe(0)
      },
    )

    await step('the collapsed sidebar cannot take focus', async () => {
      const link = within(sidebar).getByRole('link', {
        hidden: true,
        name: 'Overview',
      })

      link.focus()
      await expect(link).not.toHaveFocus()

      toggle.focus()
      await userEvent.tab()
      await expect(
        within(main).getByRole('button', { name: 'Primary action' }),
      ).toHaveFocus()
    })

    await step('opening it makes its links reachable again', async () => {
      await userEvent.click(toggle)

      const link = within(sidebar).getByRole('link', { name: 'Overview' })
      await waitFor(() => {
        link.focus()
        return expect(link).toHaveFocus()
      })
    })

    settleFocus()
  },
}

export const SidebarOnRight: Story = {
  args: { sidebarSide: 'right' },
  play: async ({ canvas }) => {
    const { main, sidebar, toggle } = regions(canvas)
    const sidebarBox = sidebar.getBoundingClientRect()

    await expect(sidebarBox.right).toBe(window.innerWidth)
    await expect(main.getBoundingClientRect().left).toBe(0)
    await expect(main.getBoundingClientRect().right).toBeLessThanOrEqual(
      sidebarBox.left,
    )
    await expect(toggle.getBoundingClientRect().left).toBeGreaterThan(
      window.innerWidth / 2,
    )
  },
}

export const LongContent: Story = {
  args: { children: longContent },
  play: async ({ canvas, userEvent }) => {
    const { main } = regions(canvas)
    const action = within(main).getByRole('button', { name: 'Last action' })

    await expect(action.getBoundingClientRect().top).toBeGreaterThan(
      window.innerHeight,
    )

    for (
      let attempt = 0;
      attempt < 6 && document.activeElement !== action;
      attempt++
    )
      await userEvent.tab()

    await expect(action).toHaveFocus()
    await expect(action.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      window.innerHeight,
    )
    await expect(canvas.getByRole('banner').getBoundingClientRect().top).toBe(0)

    settleFocus()
  },
}

export const Mobile: Story = {
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  play: async ({ canvas, step, userEvent }) => {
    const toggle = canvas.getByRole('button', { name: 'Toggle Sidebar' })
    const body = within(document.body)

    await step('the sidebar is closed', async () => {
      await expect(
        canvas.queryByRole('complementary', { hidden: true }),
      ).toBeNull()
      await expect(canvas.getByRole('main').getBoundingClientRect().left).toBe(
        0,
      )
    })

    await step('the toggle opens the sidebar over the page', async () => {
      await userEvent.click(toggle)

      const dialog = await body.findByRole('dialog')
      await waitFor(() =>
        expect(
          within(dialog).getByRole('link', { name: 'Overview' }),
        ).toBeVisible(),
      )
    })

    await step('Escape closes it and returns focus to the toggle', async () => {
      await userEvent.keyboard('{Escape}')

      await waitFor(() => expect(body.queryByRole('dialog')).toBeNull())
      await expect(toggle).toHaveFocus()
    })

    settleFocus()
  },
}

export const ReportsSidebarToggle: Story = {
  args: { onSidebarOpenChange: fn(), sidebarOpen: false },
  play: async ({ args, canvas, userEvent }) => {
    const { sidebar, toggle } = regions(canvas)

    await userEvent.click(toggle)

    await expect(args.onSidebarOpenChange).toHaveBeenCalledOnce()
    await expect(args.onSidebarOpenChange).toHaveBeenCalledWith(true)
    await expect(sidebar.getBoundingClientRect().right).toBeLessThanOrEqual(0)

    settleFocus()
  },
}
