import type { Meta, StoryObj } from '@storybook/react-vite'
import { ScrollArea, ScrollBar } from '@tc96/primitives/scroll-area'
import type { ComponentProps } from 'react'
import { expect, userEvent, waitFor, within } from 'storybook/test'

interface FileEntry {
  modified: string
  name: string
  owner: string
  size: string
}

const longFileName =
  'quarterly-revenue-forecast-by-region-and-channel-final-v3.xlsx'

const fileNames = [
  'brand-guidelines.pdf',
  longFileName,
  'onboarding-checklist.docx',
  'hero-banner@2x.png',
  'customer-interviews.mp4',
  'pricing-page-copy.md',
  'invoice-0423.pdf',
  'team-offsite-agenda.docx',
  'logo-dark.svg',
  'logo-light.svg',
  'roadmap-2027.key',
  'support-macros.csv',
  'release-notes-4.2.md',
  'contract-acme-signed.pdf',
  'icon-set.fig',
  'usability-test-notes.md',
  'q3-board-deck.pptx',
  'press-kit.zip',
  'newsletter-october.html',
  'api-keys-rotation.txt',
  'expense-report-sept.xlsx',
  'feature-flags.json',
  'office-floor-plan.pdf',
  'recruiting-pipeline.csv',
  'style-tokens.json',
  'interview-scorecard.docx',
  'launch-video-final.mov',
  'security-review.pdf',
  'payroll-summary.xlsx',
  'sitemap.xml',
]

const owners = ['Ana Souza', 'Bruno Lima', 'Carla Mendes', 'Diego Rocha']

const files: FileEntry[] = fileNames.map((name, index) => ({
  modified: `Oct ${String((index % 28) + 1).padStart(2, '0')}, 2026`,
  name,
  owner: owners[index % owners.length] ?? 'Ana Souza',
  size: `${(((index * 37) % 480) / 10 + 0.4).toFixed(1)} MB`,
}))

const FileRow = ({ file }: Readonly<{ file: FileEntry }>) => (
  <li className="flex items-center gap-3 rounded-md px-3 py-2 text-sm">
    <span className="truncate">{file.name}</span>
    <span className="ms-auto shrink-0 text-muted-foreground tabular-nums">
      {file.size}
    </span>
  </li>
)

const FileList = ({ rows = files.length }: Readonly<{ rows?: number }>) => (
  <ul aria-label="Files" className="flex flex-col p-1">
    {files.slice(0, rows).map((file) => (
      <FileRow file={file} key={file.name} />
    ))}
  </ul>
)

const meta = {
  args: { className: 'h-72 w-64 rounded-lg border' },
  component: ScrollArea,
  parameters: { layout: 'centered' },
  render: (args) => (
    <ScrollArea {...args}>
      <FileList />
    </ScrollArea>
  ),
  subcomponents: { ScrollBar },
  title: 'Primitives/ScrollArea',
} satisfies Meta<typeof ScrollArea>

export default meta

type Story = StoryObj<typeof meta>

const viewportOf = (element: Element) =>
  element.querySelector('[data-slot="scroll-area-viewport"]') as HTMLElement

const rootOf = (canvasElement: HTMLElement) =>
  viewportOf(canvasElement).parentElement as HTMLElement

const contentOf = (viewport: HTMLElement) =>
  viewport.querySelector('[data-slot="scroll-area-content"]') as HTMLElement

const scrollbarsOf = (root: HTMLElement) =>
  Array.from(
    root.querySelectorAll<HTMLElement>(
      ':scope > [data-slot="scroll-area-scrollbar"]',
    ),
  )

const verticalScrollbarOf = (root: HTMLElement) =>
  root.querySelector(
    ':scope > [data-slot="scroll-area-scrollbar"][data-orientation="vertical"]',
  ) as HTMLElement

const opaqueStopOf = (maskImage: string, direction: string) =>
  maskImage.match(
    new RegExp(`linear-gradient\\(${direction}rgb\\(0, 0, 0\\) ([^,]+),`),
  )?.[1]

const fadeOf = (viewport: HTMLElement) => {
  const { maskImage } = getComputedStyle(viewport)
  return {
    bottom: opaqueStopOf(maskImage, ''),
    top: opaqueStopOf(maskImage, 'to top, '),
  }
}

const waitForOverflow = async (root: HTMLElement) =>
  waitFor(() => expect(root).toHaveAttribute('data-has-overflow-y'))

export const Default: Story = {
  play: async ({ canvasElement, step }) => {
    const root = rootOf(canvasElement)
    const viewport = viewportOf(canvasElement)

    await step('The class names go to the root', async () => {
      await expect(root).toHaveClass('h-72', 'rounded-lg', 'border')
      await expect(viewport).not.toHaveClass('h-72')
      const box = viewport.getBoundingClientRect()
      await expect(box.height).toBe(root.clientHeight)
      await expect(box.width).toBe(root.clientWidth)
    })

    await step('Only the overflowing axis gets a scrollbar', async () => {
      await waitForOverflow(root)
      await expect(root).not.toHaveAttribute('data-has-overflow-x')
      const scrollbars = scrollbarsOf(root)
      await expect(scrollbars).toHaveLength(1)
      await expect(scrollbars[0]).toHaveAttribute(
        'data-orientation',
        'vertical',
      )
      await expect(
        root.querySelector('[data-slot="scroll-area-corner"]'),
      ).toBeNull()
    })

    await step('Long content is clamped to the viewport width', async () => {
      await expect(contentOf(viewport).getBoundingClientRect().width).toBe(
        viewport.clientWidth,
      )
      const name = within(canvasElement).getByText(longFileName)
      await expect(name.scrollWidth).toBeGreaterThan(name.clientWidth)
      await expect(root).not.toHaveAttribute('data-has-overflow-x')
    })
  },
}

export const Horizontal: Story = {
  args: { className: 'w-96 max-w-full rounded-lg border' },
  render: (args) => (
    <ScrollArea {...args}>
      <ul aria-label="Files" className="flex w-max gap-3 p-3">
        {files.slice(0, 12).map((file) => (
          <li
            className="flex w-36 shrink-0 flex-col gap-1 rounded-md bg-muted p-3 text-sm"
            key={file.name}
          >
            <span className="truncate font-medium">{file.name}</span>
            <span className="text-muted-foreground tabular-nums">
              {file.size}
            </span>
          </li>
        ))}
      </ul>
    </ScrollArea>
  ),
}

export const BothAxes: Story = {
  args: { className: 'h-72 w-80 max-w-full rounded-lg border' },
  render: (args) => (
    <ScrollArea {...args}>
      <ul aria-label="Files" className="flex w-max flex-col p-1">
        {files.map((file) => (
          <li
            className="grid grid-cols-[16rem_5rem_7rem_8rem] gap-4 rounded-md px-3 py-2 text-sm"
            key={file.name}
          >
            <span className="truncate">{file.name}</span>
            <span className="text-muted-foreground tabular-nums">
              {file.size}
            </span>
            <span className="text-muted-foreground">{file.modified}</span>
            <span className="text-muted-foreground">{file.owner}</span>
          </li>
        ))}
      </ul>
    </ScrollArea>
  ),
  play: async ({ canvasElement, step }) => {
    const root = rootOf(canvasElement)

    await step('Both scrollbars and the corner render', async () => {
      await waitFor(() => expect(root).toHaveAttribute('data-has-overflow-x'))
      await expect(root).toHaveAttribute('data-has-overflow-y')
      const orientations = scrollbarsOf(root).map((scrollbar) =>
        scrollbar.getAttribute('data-orientation'),
      )
      await expect(orientations).toEqual(['vertical', 'horizontal'])
      await expect(
        root.querySelector('[data-slot="scroll-area-corner"]'),
      ).not.toBeNull()
    })

    await step('They are hidden from assistive technology', async () => {
      for (const scrollbar of scrollbarsOf(root))
        await expect(scrollbar).toHaveAttribute('aria-hidden', 'true')
      await expect(
        root.querySelector('[data-slot="scroll-area-corner"]'),
      ).toHaveAttribute('aria-hidden', 'true')
    })
  },
}

export const NoOverflow: Story = {
  render: (args) => (
    <ScrollArea {...args}>
      <FileList rows={3} />
    </ScrollArea>
  ),
  play: async ({ canvasElement, step }) => {
    const root = rootOf(canvasElement)
    const viewport = viewportOf(canvasElement)

    await step('No scrollbar renders', async () => {
      await expect(within(canvasElement).getAllByRole('listitem')).toHaveLength(
        3,
      )
      await expect(root).not.toHaveAttribute('data-has-overflow-y')
      await expect(scrollbarsOf(root)).toHaveLength(0)
    })

    await step('The viewport is out of the tab order', async () => {
      await expect(viewport).toHaveAttribute('tabindex', '-1')
      await userEvent.tab()
      await expect(viewport).not.toHaveFocus()
    })
  },
}

export const PinnedFooter: Story = {
  args: { fill: true },
  render: (args) => (
    <ScrollArea {...args}>
      <div className="flex min-h-full flex-col p-1">
        <FileList rows={3} />
        <p className="mt-auto border-t px-3 py-2 text-muted-foreground text-sm">
          3 files
        </p>
      </div>
    </ScrollArea>
  ),
  play: async ({ canvasElement }) => {
    const viewport = viewportOf(canvasElement)
    await expect(contentOf(viewport).getBoundingClientRect().height).toBe(
      viewport.clientHeight,
    )
    const footer = within(canvasElement).getByText('3 files')
    await expect(footer.getBoundingClientRect().bottom).toBeCloseTo(
      viewport.getBoundingClientRect().bottom - 4,
      0,
    )
  },
}

export const Nested: Story = {
  args: { className: 'h-80 w-72 rounded-lg border' },
  render: (args) => {
    const inner: ComponentProps<typeof ScrollArea> = {
      className: 'h-72 w-64 rounded-lg border',
      overscrollContain: true,
    }
    return (
      <ScrollArea {...args}>
        <div className="flex flex-col gap-3 p-4 text-sm">
          <p className="font-medium">Shared folder</p>
          <p className="text-muted-foreground">
            Files the whole team can open and edit. New uploads appear at the
            top of the list.
          </p>
          <ScrollArea {...inner}>
            <FileList />
          </ScrollArea>
          {files.slice(0, 12).map((file) => (
            <p className="text-muted-foreground" key={file.name}>
              {file.owner} uploaded {file.name}.
            </p>
          ))}
        </div>
      </ScrollArea>
    )
  },
  play: async ({ canvasElement }) => {
    const outer = viewportOf(canvasElement)
    const list = within(canvasElement).getByRole('list', { name: 'Files' })
    const inner = list.closest(
      '[data-slot="scroll-area-viewport"]',
    ) as HTMLElement
    await waitFor(() =>
      expect(inner.parentElement).toHaveAttribute('data-has-overflow-y'),
    )
    await expect(getComputedStyle(inner).overscrollBehaviorY).toBe('contain')
    await expect(getComputedStyle(outer).overscrollBehaviorY).toBe('auto')
  },
}

export const ScrollFade: Story = {
  args: { scrollFade: true },
  play: async ({ canvasElement }) => {
    const viewport = viewportOf(canvasElement)
    await waitFor(() =>
      expect(fadeOf(viewport)).toEqual({
        bottom: 'calc(100% - 24px)',
        top: '100%',
      }),
    )
    viewport.scrollTo({ top: viewport.scrollHeight })
    await waitFor(() =>
      expect(fadeOf(viewport)).toEqual({
        bottom: '100%',
        top: 'calc(100% - 24px)',
      }),
    )
  },
}

export const ScrollbarGutter: Story = {
  args: { scrollbarGutter: true },
  play: async ({ canvasElement }) => {
    const viewport = viewportOf(canvasElement)
    await waitForOverflow(rootOf(canvasElement))
    await expect(getComputedStyle(viewport).paddingInlineEnd).toBe('10px')
    await expect(getComputedStyle(viewport).paddingBottom).toBe('0px')
  },
}

export const Unclamped: Story = {
  args: { clampContentMinWidth: false },
  play: async ({ canvasElement }) => {
    const root = rootOf(canvasElement)
    const viewport = viewportOf(canvasElement)
    await waitFor(() => expect(root).toHaveAttribute('data-has-overflow-x'))
    await expect(
      contentOf(viewport).getBoundingClientRect().width,
    ).toBeGreaterThan(viewport.clientWidth)
  },
}

export const FocusableWhenScrollable: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const viewport = viewportOf(canvasElement)
    await waitForOverflow(rootOf(canvasElement))
    await expect(viewport).toHaveAttribute('tabindex', '0')
    await userEvent.tab()
    await expect(viewport).toHaveFocus()
    await expect(viewport.matches(':focus-visible')).toBe(true)
    await waitFor(() =>
      expect(getComputedStyle(viewport).boxShadow).not.toBe('none'),
    )
  },
}

export const ScrollbarShowsOnHover: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const root = rootOf(canvasElement)
    await waitForOverflow(root)
    const scrollbar = verticalScrollbarOf(root)
    await expect(getComputedStyle(scrollbar).opacity).toBe('0')
    await userEvent.hover(viewportOf(canvasElement))
    await expect(scrollbar).toHaveAttribute('data-hovering')
    await waitFor(() => expect(getComputedStyle(scrollbar).opacity).toBe('1'))
    await userEvent.unhover(viewportOf(canvasElement))
    await waitFor(() => expect(scrollbar).not.toHaveAttribute('data-hovering'))
  },
}

export const ScrollbarShowsWhileScrolling: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const root = rootOf(canvasElement)
    await waitForOverflow(root)
    const scrollbar = verticalScrollbarOf(root)
    const viewport = viewportOf(canvasElement)
    viewport.dispatchEvent(
      new WheelEvent('wheel', { bubbles: true, deltaY: 200 }),
    )
    viewport.scrollTo({ top: 200 })
    await waitFor(() => expect(scrollbar).toHaveAttribute('data-scrolling'))
    await expect(root).toHaveAttribute('data-scrolling')
    await waitFor(() => expect(getComputedStyle(scrollbar).opacity).toBe('1'))
    await waitFor(
      () => expect(scrollbar).not.toHaveAttribute('data-scrolling'),
      { timeout: 2000 },
    )
  },
}

export const OverflowEdgesFollowScroll: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const root = rootOf(canvasElement)
    const viewport = viewportOf(canvasElement)
    await waitFor(() => expect(root).toHaveAttribute('data-overflow-y-end'))
    await expect(root).not.toHaveAttribute('data-overflow-y-start')
    await expect(
      viewport.style.getPropertyValue('--scroll-area-overflow-y-start'),
    ).toBe('0px')
    viewport.scrollTo({ top: viewport.scrollHeight })
    await waitFor(() => expect(root).toHaveAttribute('data-overflow-y-start'))
    await expect(root).not.toHaveAttribute('data-overflow-y-end')
    await expect(
      viewport.style.getPropertyValue('--scroll-area-overflow-y-end'),
    ).toBe('0px')
  },
}
