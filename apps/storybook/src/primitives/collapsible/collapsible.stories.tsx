import { CaretDownIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@tc96/primitives/collapsible'
import type { ComponentProps } from 'react'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'

const trigger = 'Show details'
const content = 'Describe what the panel reveals here.'

const triggerClassName =
  'group/trigger inline-flex items-center gap-2 font-medium text-sm'

const onOpenChange = fn()

const Chevron = () => (
  <CaretDownIcon
    aria-hidden="true"
    className="size-4 transition-transform group-data-panel-open/trigger:rotate-180"
  />
)

interface DetailsOptions {
  hiddenUntilFound?: boolean
  keepMounted?: boolean
}

const details = (
  args: ComponentProps<typeof Collapsible>,
  { hiddenUntilFound, keepMounted }: DetailsOptions = {},
) => (
  <Collapsible {...args}>
    <CollapsibleTrigger className={triggerClassName}>
      {trigger}
      <Chevron />
    </CollapsibleTrigger>
    <CollapsiblePanel
      hiddenUntilFound={hiddenUntilFound}
      keepMounted={keepMounted}
    >
      <p className="pt-2 text-muted-foreground text-sm">{content}</p>
    </CollapsiblePanel>
  </Collapsible>
)

const meta = {
  args: { onOpenChange },
  beforeEach: () => {
    onOpenChange.mockClear()
  },
  component: Collapsible,
  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  render: (args) => details(args),
  subcomponents: { CollapsiblePanel, CollapsibleTrigger },
  title: 'Primitives/Collapsible',
} satisfies Meta<typeof Collapsible>

export default meta

type Story = StoryObj<typeof meta>

const slotOf = (canvasElement: HTMLElement, slot: string) =>
  canvasElement.querySelector(`[data-slot="${slot}"]`) as HTMLElement | null

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole('button', { name: trigger })
    await expect(button).toHaveAttribute('aria-expanded', 'false')
    await expect(canvas.queryByText(content)).toBeNull()
    await userEvent.click(button)
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await expect(button).toHaveAttribute('aria-expanded', 'true')
    const panel = slotOf(canvasElement, 'collapsible-panel') as HTMLElement
    await expect(button).toHaveAttribute('aria-controls', panel.id)
    await waitFor(() => expect(canvas.getByText(content)).toBeVisible())
    await userEvent.click(button)
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await expect(button).toHaveAttribute('aria-expanded', 'false')
    await waitFor(() => expect(canvas.queryByText(content)).toBeNull())
  },
}

export const DefaultOpen: Story = {
  args: { defaultOpen: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { name: trigger })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    await expect(canvas.getByText(content)).toBeVisible()
  },
}

export const ButtonTrigger: Story = {
  render: () => (
    <Collapsible>
      <CollapsibleTrigger
        className="group/trigger"
        render={<Button variant="outline" />}
      >
        {trigger}
        <Chevron />
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <p className="pt-2 text-muted-foreground text-sm">{content}</p>
      </CollapsiblePanel>
    </Collapsible>
  ),
}

export const IconTrigger: Story = {
  render: () => (
    <Collapsible>
      <div className="flex items-center justify-between gap-2">
        <span className="font-medium text-sm">Section title</span>
        <CollapsibleTrigger
          aria-label={trigger}
          className="group/trigger"
          render={<Button size="icon-sm" variant="ghost" />}
        >
          <Chevron />
        </CollapsibleTrigger>
      </div>
      <CollapsiblePanel>
        <p className="pt-2 text-muted-foreground text-sm">{content}</p>
      </CollapsiblePanel>
    </Collapsible>
  ),
}

export const Nested: Story = {
  render: () => (
    <Collapsible defaultOpen>
      <CollapsibleTrigger className={triggerClassName}>
        {trigger}
        <Chevron />
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <div className="flex flex-col gap-2 pt-2 ps-4">
          <p className="text-muted-foreground text-sm">{content}</p>
          <Collapsible>
            <CollapsibleTrigger className={triggerClassName}>
              Show more details
              <Chevron />
            </CollapsibleTrigger>
            <CollapsiblePanel>
              <p className="pt-2 text-muted-foreground text-sm">
                Describe what the inner panel reveals here.
              </p>
            </CollapsiblePanel>
          </Collapsible>
        </div>
      </CollapsiblePanel>
    </Collapsible>
  ),
}

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ args, canvasElement, step }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole('button', { name: trigger })

    await step('Every part is marked disabled', async () => {
      await expect(button).toHaveAttribute('data-disabled')
      await expect(button).toHaveAttribute('aria-disabled', 'true')
      await expect(button).not.toHaveAttribute('disabled')
      await expect(slotOf(canvasElement, 'collapsible')).toHaveAttribute(
        'data-disabled',
      )
    })

    await step('Presses and keys do nothing', async () => {
      await userEvent.tab()
      await expect(button).toHaveFocus()
      await userEvent.keyboard('{Enter}')
      await userEvent.keyboard(' ')
      await userEvent.click(button)
      await expect(args.onOpenChange).not.toHaveBeenCalled()
      await expect(button).toHaveAttribute('aria-expanded', 'false')
      await expect(canvas.queryByText(content)).toBeNull()
    })
  },
}

export const Controlled: Story = {
  args: { open: false },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: trigger }))
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await expect(canvas.queryByText(content)).toBeNull()
    await expect(canvas.getByRole('button', { name: trigger })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  },
}

export const KeepMounted: Story = {
  render: (args) => details(args, { keepMounted: true }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const panel = slotOf(canvasElement, 'collapsible-panel') as HTMLElement
    await expect(panel).toHaveAttribute('hidden')
    await expect(canvas.getByText(content)).not.toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: trigger }))
    await waitFor(() => expect(canvas.getByText(content)).toBeVisible())
    await expect(slotOf(canvasElement, 'collapsible-panel')).toBe(panel)
  },
}

export const HiddenUntilFound: Story = {
  render: (args) => details(args, { hiddenUntilFound: true }),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const panel = slotOf(canvasElement, 'collapsible-panel') as HTMLElement
    await expect(panel).toHaveAttribute('hidden', 'until-found')
    panel.dispatchEvent(new Event('beforematch', { bubbles: true }))
    await waitFor(() =>
      expect(args.onOpenChange).toHaveBeenCalledWith(true, expect.anything()),
    )
    await waitFor(() => expect(canvas.getByText(content)).toBeVisible())
    await expect(canvas.getByRole('button', { name: trigger })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  },
}

export const KeyboardToggle: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.tab()
    await expect(button).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(button).toHaveAttribute('aria-expanded', 'true')
    await waitFor(() => expect(canvas.getByText(content)).toBeVisible())
    await userEvent.keyboard(' ')
    await expect(button).toHaveAttribute('aria-expanded', 'false')
    await waitFor(() => expect(canvas.queryByText(content)).toBeNull())
  },
}

export const StateAttributes: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const root = slotOf(canvasElement, 'collapsible') as HTMLElement
    const button = slotOf(canvasElement, 'collapsible-trigger') as HTMLElement
    await expect(root).toHaveAttribute('data-closed')
    await expect(root).not.toHaveAttribute('data-open')
    await expect(button).not.toHaveAttribute('data-panel-open')
    await userEvent.click(button)
    await expect(root).toHaveAttribute('data-open')
    await expect(root).not.toHaveAttribute('data-closed')
    await expect(button).toHaveAttribute('data-panel-open')
    await waitFor(() =>
      expect(slotOf(canvasElement, 'collapsible-panel')).toHaveAttribute(
        'data-open',
      ),
    )
  },
}

export const HeightFollowsContent: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: trigger }))
    const panel = slotOf(canvasElement, 'collapsible-panel') as HTMLElement
    await waitFor(() =>
      expect(panel.getBoundingClientRect().height).toBeCloseTo(
        panel.scrollHeight,
        0,
      ),
    )
    await waitFor(() =>
      expect(panel.style.getPropertyValue('--collapsible-panel-height')).toBe(
        'auto',
      ),
    )
  },
}
