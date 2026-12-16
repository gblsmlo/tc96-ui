import type { Meta, StoryObj } from '@storybook/react-vite'
import { Collapsible } from '@tc96/primitives/collapsible'
import { expect, waitFor } from 'storybook/test'
import {
  collapsibleArgs,
  content,
  details,
  openArgs,
  resetCallbacks,
  slotOf,
  trigger,
  withWidth,
} from './collapsible-fixtures.tsx'

const meta = {
  title: 'Primitives/Collapsible/Behaviors',
  component: Collapsible,
  tags: ['!autodocs'],
  args: collapsibleArgs,
  beforeEach: resetCallbacks,
  decorators: [withWidth],
  render: (args) => details(args),
} satisfies Meta<typeof Collapsible>

export default meta

type Story = StoryObj<typeof meta>

export const ClickOpensPanel: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await expect(button).toHaveAttribute('aria-expanded', 'false')
    await expect(canvas.queryByText(content)).toBeNull()
    await userEvent.click(button)
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await expect(button).toHaveAttribute('aria-expanded', 'true')
    await waitFor(() => expect(canvas.getByText(content)).toBeVisible())
  },
}

export const ClickClosesOpenPanel: Story = {
  args: openArgs,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await expect(canvas.getByText(content)).toBeVisible()
    await userEvent.click(button)
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: 'trigger-press' }),
    )
    await expect(button).toHaveAttribute('aria-expanded', 'false')
    await waitFor(() => expect(canvas.queryByText(content)).toBeNull())
  },
}

export const DefaultOpenShowsPanel: Story = {
  args: openArgs,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: trigger })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    await expect(canvas.getByText(content)).toBeVisible()
  },
}

export const TriggerControlsItsPanel: Story = {
  args: openArgs,
  play: async ({ canvas, canvasElement }) => {
    const controls = canvas
      .getByRole('button', { name: trigger })
      .getAttribute('aria-controls')
    await expect(controls).toBeTruthy()
    await expect(
      canvasElement.ownerDocument.getElementById(controls ?? ''),
    ).toContainElement(canvas.getByText(content))
  },
}

export const EnterTogglesPanel: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.tab()
    await expect(button).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(button).toHaveAttribute('aria-expanded', 'true')
    await waitFor(() => expect(canvas.getByText(content)).toBeVisible())
    await userEvent.keyboard('{Enter}')
    await expect(button).toHaveAttribute('aria-expanded', 'false')
    await waitFor(() => expect(canvas.queryByText(content)).toBeNull())
  },
}

export const SpaceTogglesPanel: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.tab()
    await expect(button).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(button).toHaveAttribute('aria-expanded', 'true')
    await waitFor(() => expect(canvas.getByText(content)).toBeVisible())
    await userEvent.keyboard(' ')
    await expect(button).toHaveAttribute('aria-expanded', 'false')
    await waitFor(() => expect(canvas.queryByText(content)).toBeNull())
  },
}

export const DisabledIgnoresPresses: Story = {
  args: { disabled: true },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await userEvent.tab()
    await expect(button).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')
    await userEvent.click(button)
    await expect(args.onOpenChange).not.toHaveBeenCalled()
    await expect(button).toHaveAttribute('aria-expanded', 'false')
    await expect(canvas.queryByText(content)).toBeNull()
  },
}

export const DisabledMarksEveryPart: Story = {
  args: { disabled: true },
  play: async ({ canvas, canvasElement }) => {
    const button = canvas.getByRole('button', { name: trigger })
    await expect(button).toHaveAttribute('data-disabled')
    await expect(button).toHaveAttribute('aria-disabled', 'true')
    await expect(button).not.toHaveAttribute('disabled')
    await expect(slotOf(canvasElement, 'collapsible')).toHaveAttribute(
      'data-disabled',
    )
  },
}

export const ControlledClosedStaysClosed: Story = {
  args: { open: false },
  play: async ({ args, canvas, userEvent }) => {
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

export const KeepsPanelMountedWhenClosed: Story = {
  render: (args) => details(args, { keepMounted: true }),
  play: async ({ canvas, canvasElement, userEvent }) => {
    const panel = slotOf(canvasElement, 'collapsible-panel') as HTMLElement
    await expect(panel).toHaveAttribute('hidden')
    await expect(canvas.getByText(content)).not.toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: trigger }))
    await waitFor(() => expect(canvas.getByText(content)).toBeVisible())
    await expect(slotOf(canvasElement, 'collapsible-panel')).toBe(panel)
  },
}

export const OpensWhenFoundInPage: Story = {
  render: (args) => details(args, { hiddenUntilFound: true }),
  play: async ({ args, canvas, canvasElement }) => {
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

export const ExposesOpenStateAttributes: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement, userEvent }) => {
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
  play: async ({ canvas, canvasElement, userEvent }) => {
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
