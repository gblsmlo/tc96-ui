import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@tc96/primitives/frame'
import { expect, within } from 'storybook/test'
import { FrameCanvas } from './frame-frame.tsx'

const title = 'Frame title'
const description = 'A sentence about what the panels below hold.'
const content = 'The panel holds the main content of the frame.'
const footer = 'A note or the actions that apply to the panels.'

const header = (
  <FrameHeader>
    <FrameTitle>{title}</FrameTitle>
    <FrameDescription>{description}</FrameDescription>
  </FrameHeader>
)

const panel = (
  <FramePanel>
    <p className="text-sm">{content}</p>
  </FramePanel>
)

const footerPart = (
  <FrameFooter>
    <p className="text-muted-foreground text-sm">{footer}</p>
  </FrameFooter>
)

const meta = {
  args: { children: [header, panel, footerPart] },
  argTypes: { children: { control: false } },
  component: Frame,
  decorators: [FrameCanvas],
  parameters: { layout: 'centered' },
  subcomponents: {
    FrameDescription,
    FrameFooter,
    FrameHeader,
    FramePanel,
    FrameTitle,
  },
  title: 'Primitives/Frame',
} satisfies Meta<typeof Frame>

export default meta

type Story = StoryObj<typeof meta>

const closestSlot = (element: HTMLElement, slot: string) => {
  const part = element.closest<HTMLElement>(`[data-slot="${slot}"]`)
  if (!part) throw new Error(`No ancestor with data-slot="${slot}"`)
  return part
}

const slotIn = (root: HTMLElement, slot: string) => {
  const part = root.querySelector<HTMLElement>(`[data-slot="${slot}"]`)
  if (!part) throw new Error(`No element with data-slot="${slot}"`)
  return part
}

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const titlePart = canvas.getByText(title)
    const descriptionPart = canvas.getByText(description)

    await expect(closestSlot(titlePart, 'frame').tagName).toBe('DIV')
    await expect(closestSlot(titlePart, 'frame-panel-header').tagName).toBe(
      'HEADER',
    )
    await expect(titlePart).toHaveAttribute('data-slot', 'frame-panel-title')
    await expect(titlePart.tagName).toBe('DIV')
    await expect(descriptionPart).toHaveAttribute(
      'data-slot',
      'frame-panel-description',
    )
    await expect(descriptionPart.tagName).toBe('DIV')
    await expect(
      closestSlot(canvas.getByText(content), 'frame-panel').tagName,
    ).toBe('DIV')
    await expect(
      closestSlot(canvas.getByText(footer), 'frame-panel-footer').tagName,
    ).toBe('FOOTER')
    await expect(canvas.queryByRole('heading')).toBeNull()
  },
}

export const TitleOnly: Story = {
  args: {
    children: [
      <FrameHeader key="header">
        <FrameTitle>{title}</FrameTitle>
      </FrameHeader>,
      panel,
    ],
  },
}

export const WithoutHeader: Story = {
  args: { children: [panel, footerPart] },
}

export const WithoutFooter: Story = {
  args: { children: [header, panel] },
}

export const PanelsOnly: Story = {
  args: {
    children: [
      panel,
      <FramePanel key="second">
        <p className="text-sm">A second panel holds a separate group.</p>
      </FramePanel>,
    ],
  },
}

export const SeparatedPanels: Story = {
  args: {
    children: [
      header,
      panel,
      <FramePanel key="second">
        <p className="text-sm">A second panel holds a separate group.</p>
      </FramePanel>,
      footerPart,
    ],
  },
  play: async ({ canvasElement }) => {
    const panels = canvasElement.querySelectorAll<HTMLElement>(
      '[data-slot="frame-panel"]',
    )
    await expect(panels).toHaveLength(2)
    const [first, second] = panels
    await expect(first.previousElementSibling).toBe(
      slotIn(canvasElement, 'frame-panel-header'),
    )
    await expect(getComputedStyle(first).marginTop).toBe('0px')
    await expect(second.previousElementSibling).toBe(first)
    await expect(getComputedStyle(second).marginTop).toBe('4px')
    const footerElement = slotIn(canvasElement, 'frame-panel-footer')
    await expect(footerElement.previousElementSibling).toBe(second)
    await expect(getComputedStyle(footerElement).marginTop).toBe('0px')
  },
}

const items = ['First item', 'Second item', 'Third item']

export const ListInPanel: Story = {
  args: { children: undefined },
  render: () => (
    <section aria-labelledby="list-frame-title">
      <Frame>
        <FrameHeader>
          <FrameTitle>
            <h2 id="list-frame-title">Items</h2>
          </FrameTitle>
          <FrameDescription>{description}</FrameDescription>
        </FrameHeader>
        <FramePanel className="p-0">
          <ul className="divide-y">
            {items.map((item) => (
              <li className="px-5 py-3 text-sm" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </FramePanel>
        <FrameFooter>
          <p className="text-muted-foreground text-sm">{footer}</p>
        </FrameFooter>
      </Frame>
    </section>
  ),
  play: async ({ canvasElement }) => {
    const panelStyle = getComputedStyle(slotIn(canvasElement, 'frame-panel'))
    await expect(panelStyle.paddingTop).toBe('0px')
    await expect(panelStyle.paddingInlineStart).toBe('0px')
    await expect(panelStyle.borderTopWidth).toBe('1px')
    await expect(panelStyle.borderTopLeftRadius).not.toBe('0px')
  },
}

export const Landmarks: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="flex flex-col gap-6">
      <Frame>{[header, panel, footerPart]}</Frame>
      <section aria-labelledby="landmark-title">
        <Frame>
          <FrameHeader>
            <FrameTitle>
              <h2 id="landmark-title">Team members</h2>
            </FrameTitle>
          </FrameHeader>
          <FramePanel>{content}</FramePanel>
          {footerPart}
        </Frame>
      </section>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const frames = canvasElement.querySelectorAll<HTMLElement>(
      '[data-slot="frame"]',
    )
    await expect(frames).toHaveLength(2)
    const [bare] = frames

    await expect(within(bare).getByRole('banner')).toBe(
      slotIn(bare, 'frame-panel-header'),
    )
    await expect(within(bare).getByRole('contentinfo')).toBe(
      slotIn(bare, 'frame-panel-footer'),
    )

    const section = canvas.getByRole('region', { name: 'Team members' })
    await expect(slotIn(section, 'frame-panel-header').tagName).toBe('HEADER')
    await expect(slotIn(section, 'frame-panel-footer').tagName).toBe('FOOTER')

    for (const frame of frames) await expect(frame).not.toHaveAttribute('role')
    const regions = canvas.getAllByRole('region')
    await expect(regions).toHaveLength(1)
    await expect(regions[0].tagName).toBe('SECTION')
  },
}
