import { Sidebar } from '@tc96/primitives/sidebar'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedSidebar,
  type ComposedSidebarArgs,
  manyLabels,
  ProjectGroup,
} from './sidebar-fixtures.tsx'

const COOKIE = 'sidebar_state'
const phone = { viewport: { isRotated: false, value: 'mobile2' } }

const meta = preview.type<{ args: ComposedSidebarArgs }>().meta({
  title: 'Primitives/Sidebar/Behaviors',
  component: Sidebar,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
  beforeEach: async () => {
    await cookieStore.delete(COOKIE)
    return () => cookieStore.delete(COOKIE)
  },
  args: { onOpenChange: fn() },
  render: (args) => <ComposedSidebar {...args} />,
})

const leftEdge = (element: HTMLElement) => element.getBoundingClientRect().left
const rightEdge = (element: HTMLElement) =>
  element.getBoundingClientRect().right

const railAndTrigger = (rail: HTMLElement, buttons: HTMLElement[]) => {
  const trigger = buttons.find((button) => button !== rail)
  if (!trigger) throw new Error('The trigger is missing')
  return trigger
}

export const TriggerCollapsesAndExpands = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const home = canvas.getByRole('button', { name: 'Home' })
    const trigger = canvas.getByRole('button', { name: 'Toggle navigation' })
    await userEvent.click(trigger)
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false)
    await waitFor(() => expect(rightEdge(home)).toBeLessThanOrEqual(0))
    await userEvent.click(trigger)
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(true)
    await waitFor(() => expect(leftEdge(home)).toBeGreaterThanOrEqual(0))
    await expect(leftEdge(home)).toBeGreaterThanOrEqual(0)
  },
})

export const TogglesOnCtrlB = meta.story({
  play: async ({ canvas, userEvent }) => {
    const home = canvas.getByRole('button', { name: 'Home' })
    await userEvent.keyboard('{Control>}b{/Control}')
    await waitFor(() => expect(rightEdge(home)).toBeLessThanOrEqual(0))
    await userEvent.keyboard('{Control>}b{/Control}')
    await waitFor(() => expect(leftEdge(home)).toBeGreaterThanOrEqual(0))
    await expect(leftEdge(home)).toBeGreaterThanOrEqual(0)
  },
})

export const TogglesOnCommandB = meta.story({
  play: async ({ canvas, userEvent }) => {
    const home = canvas.getByRole('button', { name: 'Home' })
    await userEvent.keyboard('{Meta>}b{/Meta}')
    await waitFor(() => expect(rightEdge(home)).toBeLessThanOrEqual(0))
    await expect(rightEdge(home)).toBeLessThanOrEqual(0)
  },
})

export const SavesOpenStateInCookie = meta.story({
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Toggle navigation' })
    await userEvent.click(trigger)
    await waitFor(async () =>
      expect((await cookieStore.get(COOKIE))?.value).toBe('false'),
    )
    await userEvent.click(trigger)
    await waitFor(async () =>
      expect((await cookieStore.get(COOKIE))?.value).toBe('true'),
    )
  },
})

export const StaysOpenWhileControlled = meta.story({
  args: { open: true },
  play: async ({ args, canvas, userEvent }) => {
    const home = canvas.getByRole('button', { name: 'Home' })
    const trigger = canvas.getByRole('button', { name: 'Toggle navigation' })
    await userEvent.click(trigger)
    await userEvent.click(trigger)
    await expect(leftEdge(home)).toBeGreaterThanOrEqual(0)
    // An uncontrolled sidebar would ask to open on the second click.
    await expect(args.onOpenChange).toHaveBeenNthCalledWith(2, false)
  },
})

export const KeepsTheCookieWhenAControlledSidebarStaysOpen = meta.story({
  args: { open: true },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Toggle navigation' }),
    )
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false)
    await expect(await cookieStore.get(COOKIE)).toBeNull()
  },
})

export const AnnouncesTheActiveItemAsTheCurrentPage = meta.story({
  render: (args) => (
    <ComposedSidebar {...args} body={<ProjectGroup activeButton />} />
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: 'Reports' }),
    ).not.toHaveAttribute('aria-current')
    await expect(canvas.getByRole('button', { name: 'Home' })).toHaveAttribute(
      'aria-current',
      'page',
    )
  },
})

export const AnnouncesTheActiveSubItemAsTheCurrentPage = meta.story({
  render: (args) => (
    <ComposedSidebar
      {...args}
      body={<ProjectGroup activeSubButton submenu />}
    />
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('link', { name: 'Roles' }),
    ).not.toHaveAttribute('aria-current')
    await expect(canvas.getByRole('link', { name: 'Members' })).toHaveAttribute(
      'aria-current',
      'page',
    )
  },
})

export const ShowsTooltipWhenCollapsedToIcons = meta.story({
  args: { collapsible: 'icon', defaultOpen: false },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Home' })).toHaveFocus()
    const tooltip = await screen.findByText('Open Home')
    await waitFor(() => expect(tooltip).toBeVisible())
    await userEvent.keyboard('{Escape}')
  },
})

export const OpensNoTooltipWhileExpanded = meta.story({
  args: { collapsible: 'icon' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Home' })).toHaveFocus()
    await expect(screen.queryByText('Open Home')).toBeNull()
  },
})

export const HidesExtrasWhenCollapsedToIcons = meta.story({
  args: { collapsible: 'icon' },
  render: (args) => (
    <ComposedSidebar
      {...args}
      body={<ProjectGroup action badge groupAction submenu />}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const extras = [
      canvas.getByRole('button', { name: 'Add project' }),
      canvas.getByRole('button', { name: 'More options for Reports' }),
      canvas.getByText('12'),
      canvas.getByRole('link', { name: 'Members' }),
    ]
    for (const extra of extras) await expect(extra).toBeVisible()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Toggle navigation' }),
    )
    await waitFor(() => {
      for (const extra of extras) expect(extra).not.toBeVisible()
    })
  },
})

export const RailTogglesOnClick = meta.story({
  args: { rail: true },
  play: async ({ args, canvas, userEvent }) => {
    const home = canvas.getByRole('button', { name: 'Home' })
    const rail = canvas.getByTitle('Toggle navigation')
    await userEvent.click(rail)
    await waitFor(() => expect(home).not.toBeVisible())
    await expect(
      canvas.getAllByRole('button', { name: 'Toggle navigation' }),
    ).toContain(rail)
    await userEvent.click(rail)
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(true)
    await waitFor(() => expect(leftEdge(home)).toBeGreaterThanOrEqual(0))
    await expect(leftEdge(home)).toBeGreaterThanOrEqual(0)
  },
})

export const CollapsedItemsAreSkippedByTab = meta.story({
  args: { defaultOpen: false },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(
      canvas.getByRole('button', { name: 'Toggle navigation' }),
    ).toHaveFocus()
  },
})

export const RailIsSkippedByTab = meta.story({
  args: { rail: true },
  play: async ({ canvas, userEvent }) => {
    const trigger = railAndTrigger(
      canvas.getByTitle('Toggle navigation'),
      canvas.getAllByRole('button', { name: 'Toggle navigation' }),
    )
    const account = canvas.getByRole('button', { name: 'Account' })
    account.focus()
    await expect(account).toHaveFocus()
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
  },
})

export const ShowsItemActionOnKeyboardFocus = meta.story({
  render: (args) => (
    <ComposedSidebar {...args} body={<ProjectGroup action actionOnHover />} />
  ),
  play: async ({ canvas, userEvent }) => {
    const action = canvas.getByRole('button', {
      name: 'More options for Reports',
    })
    await expect(action).not.toBeVisible()
    await userEvent.tab()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Reports' })).toHaveFocus()
    await expect(action).toBeVisible()
  },
})

export const BadgeLetsClicksReachItem = meta.story({
  render: (args) => <ComposedSidebar {...args} body={<ProjectGroup badge />} />,
  play: async ({ canvas }) => {
    const badge = canvas.getByText('12')
    await expect(badge).toBeVisible()
    const box = badge.getBoundingClientRect()
    const hit = document.elementFromPoint(
      box.x + box.width / 2,
      box.y + box.height / 2,
    )
    await expect(canvas.getByRole('button', { name: 'Home' })).toContainElement(
      hit as HTMLElement,
    )
  },
})

export const DisabledMenuButtonIsSkippedByTab = meta.story({
  render: (args) => (
    <ComposedSidebar {...args} body={<ProjectGroup disabledButton />} />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Reports' })).toHaveFocus()
  },
})

export const ScrollsLongMenuBetweenHeaderAndFooter = meta.story({
  render: (args) => (
    <ComposedSidebar {...args} body={<ProjectGroup labels={manyLabels} />} />
  ),
  play: async ({ canvas }) => {
    const header = canvas.getByText('Acme')
    const account = canvas.getByRole('button', { name: 'Account' })
    const last = canvas.getByRole('button', { name: 'Project 30' })
    const headerTop = header.getBoundingClientRect().top
    await expect(last.getBoundingClientRect().top).toBeGreaterThan(
      account.getBoundingClientRect().top,
    )
    last.focus()
    await expect(header.getBoundingClientRect().top).toBe(headerTop)
    await waitFor(() =>
      expect(last.getBoundingClientRect().bottom).toBeLessThanOrEqual(
        account.getBoundingClientRect().top,
      ),
    )
  },
})

export const OpensSheetFromTriggerOnPhone = meta.story({
  globals: phone,
  play: async ({ canvas, userEvent }) => {
    await expect(screen.queryByRole('dialog')).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Toggle navigation' }),
    )
    const sheet = await screen.findByRole('dialog')
    const home = within(sheet).getByRole('button', { name: 'Home' })
    await waitFor(() => expect(home).toBeVisible())
    await expect(home).toBeVisible()
    await userEvent.keyboard('{Control>}b{/Control}')
  },
})

export const NamesTheSheetFromTheLabelsOnPhone = meta.story({
  globals: phone,
  play: async ({ userEvent }) => {
    await userEvent.keyboard('{Control>}b{/Control}')
    const sheet = await screen.findByRole('dialog')
    await expect(sheet).toHaveAccessibleName('Main navigation')
    await expect(sheet).not.toHaveAccessibleDescription()
    await userEvent.keyboard('{Control>}b{/Control}')
  },
})

export const TakesItsWidthFromAClassOnPhone = meta.story({
  globals: phone,
  render: (args) => <ComposedSidebar {...args} className="w-40" />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Toggle navigation' }),
    )
    const sheet = await screen.findByRole('dialog')
    await expect(sheet.offsetWidth).toBe(160)
    await userEvent.keyboard('{Control>}b{/Control}')
  },
})

export const MovesFocusIntoSheetOnPhone = meta.story({
  globals: phone,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Toggle navigation' }),
    )
    const sheet = await screen.findByRole('dialog')
    await waitFor(() =>
      expect(sheet).toContainElement(document.activeElement as HTMLElement),
    )
    await userEvent.keyboard('{Control>}b{/Control}')
  },
})

export const ReturnsFocusToTriggerOnPhone = meta.story({
  globals: phone,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Toggle navigation' })
    await userEvent.click(trigger)
    const sheet = await screen.findByRole('dialog')
    await waitFor(() =>
      expect(sheet).toContainElement(document.activeElement as HTMLElement),
    )
    await userEvent.keyboard('{Control>}b{/Control}')
    await waitFor(() => expect(trigger).toHaveFocus())
    await expect(trigger).toHaveFocus()
  },
})

export const ClosesSheetOnCtrlBOnPhone = meta.story({
  globals: phone,
  play: async ({ userEvent }) => {
    await userEvent.keyboard('{Control>}b{/Control}')
    const sheet = await screen.findByRole('dialog')
    await waitFor(() => expect(sheet).toBeVisible())
    await userEvent.keyboard('{Control>}b{/Control}')
    await waitFor(() => expect(sheet).not.toBeInTheDocument())
    await expect(sheet).not.toBeInTheDocument()
  },
})

export const ClosesSheetOnFirstEscapeOnPhone = meta.story({
  globals: phone,
  play: async ({ userEvent }) => {
    await userEvent.keyboard('{Control>}b{/Control}')
    const sheet = await screen.findByRole('dialog')
    await waitFor(() =>
      expect(within(sheet).getByRole('button', { name: 'Home' })).toHaveFocus(),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(sheet).not.toBeInTheDocument())
  },
})
