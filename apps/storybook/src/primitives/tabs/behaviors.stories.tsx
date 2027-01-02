import { Tabs } from '@tc96/primitives/tabs'
import { expect, fireEvent, fn, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { hasForcedColorsOutline } from '../../test-utils/forced-colors.ts'
import {
  panelCopy,
  ProjectTabs,
  TabsCanvas,
  TabsWithDisabledFirstTab,
  tabLabels,
  tabsArgs,
} from './tabs-fixtures.tsx'

const [first, second, third] = tabLabels

const indicatorOf = (canvasElement: HTMLElement) =>
  canvasElement.querySelector('[data-slot="tab-indicator"]') as HTMLElement

const meta = preview.meta({
  title: 'Primitives/Tabs/Behaviors',
  component: Tabs,
  tags: ['!autodocs'],
  decorators: [TabsCanvas],
  args: { ...tabsArgs, onValueChange: fn() },
  render: (args) => <ProjectTabs {...args} />,
})

export const MountsOnlyTheActivePanel = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText(panelCopy.overview)).toBeVisible()
    await expect(canvas.queryByText(panelCopy.activity)).toBeNull()
  },
})

export const NamesThePanelAfterItsTab = meta.story({
  play: async ({ canvas }) => {
    const tab = canvas.getByRole('tab', { name: first })
    const panel = canvas.getByRole('tabpanel', { name: first })
    await expect(tab).toHaveAttribute('aria-controls', panel.id)
  },
})

export const SelectsATabOnClick = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const secondTab = canvas.getByRole('tab', { name: second })
    await userEvent.click(secondTab)
    await expect(args.onValueChange).toHaveBeenCalledWith(
      'activity',
      expect.objectContaining({ reason: 'none' }),
    )
    await expect(secondTab).toHaveAttribute('aria-selected', 'true')
    await expect(canvas.getByRole('tab', { name: first })).toHaveAttribute(
      'aria-selected',
      'false',
    )
    await expect(canvas.getByText(panelCopy.activity)).toBeVisible()
    await waitFor(() =>
      expect(canvas.queryByText(panelCopy.overview)).toBeNull(),
    )
  },
})

export const SelectsTheFirstEnabledTabByDefault = meta.story({
  args: { defaultValue: undefined },
  render: (args) => <TabsWithDisabledFirstTab {...args} />,
  play: async ({ args, canvas }) => {
    await waitFor(() =>
      expect(canvas.getByRole('tab', { name: second })).toHaveAttribute(
        'aria-selected',
        'true',
      ),
    )
    await expect(args.onValueChange).toHaveBeenCalledWith(
      'activity',
      expect.objectContaining({ reason: 'initial' }),
    )
    await expect(canvas.getByText(panelCopy.activity)).toBeVisible()
  },
})

export const KeepsItsTabWhenControlled = meta.story({
  args: { defaultValue: undefined, value: 'overview' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: second }))
    await expect(args.onValueChange).toHaveBeenCalledWith(
      'activity',
      expect.anything(),
    )
    await expect(canvas.getByText(panelCopy.overview)).toBeVisible()
    await expect(canvas.queryByText(panelCopy.activity)).toBeNull()
    await expect(canvas.getByRole('tab', { name: first })).toHaveAttribute(
      'aria-selected',
      'true',
    )
  },
})

export const KeepsHiddenPanelsMounted = meta.story({
  render: (args) => <ProjectTabs {...args} keepMounted />,
  play: async ({ canvas, userEvent }) => {
    const activity = canvas.getByText(panelCopy.activity)
    await expect(activity).not.toBeVisible()
    await userEvent.click(canvas.getByRole('tab', { name: second }))
    await waitFor(() => expect(activity).toBeVisible())
    await waitFor(() =>
      expect(canvas.getByText(panelCopy.overview)).not.toBeVisible(),
    )
  },
})

export const ArrowKeysMoveFocusWithoutSelecting = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const secondTab = canvas.getByRole('tab', { name: second })
    await userEvent.tab()
    await expect(canvas.getByRole('tab', { name: first })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(secondTab).toHaveFocus()
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(secondTab).toHaveAttribute('aria-selected', 'false')
  },
})

export const HomeAndEndMoveToTheFirstAndLastTab = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('tab', { name: first })).toHaveFocus()
    await userEvent.keyboard('{End}')
    await expect(canvas.getByRole('tab', { name: third })).toHaveFocus()
    await userEvent.keyboard('{Home}')
    await expect(canvas.getByRole('tab', { name: first })).toHaveFocus()
  },
})

export const FocusWrapsAroundTheEnds = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('tab', { name: first })).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByRole('tab', { name: third })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('tab', { name: first })).toHaveFocus()
  },
})

export const StopsFocusAtTheEndsWithoutLoop = meta.story({
  render: (args) => <ProjectTabs {...args} list={{ loopFocus: false }} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('tab', { name: first })).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByRole('tab', { name: first })).toHaveFocus()
    await userEvent.keyboard('{End}')
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('tab', { name: third })).toHaveFocus()
  },
})

export const SelectsTheFocusedTabOnEnter = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const secondTab = canvas.getByRole('tab', { name: second })
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    await expect(secondTab).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(secondTab).toHaveAttribute('aria-selected', 'true')
  },
})

export const SelectsTheFocusedTabOnSpace = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const secondTab = canvas.getByRole('tab', { name: second })
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    await expect(secondTab).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(secondTab).toHaveAttribute('aria-selected', 'true')
  },
})

export const SelectsATabAsFocusMovesToIt = meta.story({
  render: (args) => <ProjectTabs {...args} list={{ activateOnFocus: true }} />,
  play: async ({ args, canvas, userEvent }) => {
    const secondTab = canvas.getByRole('tab', { name: second })
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    await expect(secondTab).toHaveFocus()
    await expect(secondTab).toHaveAttribute('aria-selected', 'true')
    await expect(args.onValueChange).toHaveBeenCalledWith(
      'activity',
      expect.anything(),
    )
    await expect(canvas.getByText(panelCopy.activity)).toBeVisible()
  },
})

export const TabMovesFocusFromTheListToThePanel = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('tab', { name: first })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('tabpanel')).toHaveFocus()
  },
})

export const DisabledTabStaysReachableByKeyboard = meta.story({
  render: (args) => <ProjectTabs {...args} disabledTab />,
  play: async ({ canvas, userEvent }) => {
    const disabled = canvas.getByRole('tab', { name: third })
    await expect(disabled).toHaveAttribute('aria-disabled', 'true')
    await userEvent.tab()
    await userEvent.keyboard('{End}')
    await expect(disabled).toHaveFocus()
  },
})

export const DisabledTabIgnoresEnterAndSpace = meta.story({
  render: (args) => <ProjectTabs {...args} disabledTab />,
  play: async ({ args, canvas, userEvent }) => {
    const disabled = canvas.getByRole('tab', { name: third })
    await userEvent.tab()
    await userEvent.keyboard('{End}')
    await expect(disabled).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(canvas.getByText(panelCopy.overview)).toBeVisible()
    await expect(disabled).toHaveAttribute('aria-selected', 'false')
  },
})

export const DisabledTabIgnoresClicks = meta.story({
  render: (args) => <ProjectTabs {...args} disabledTab />,
  play: async ({ args, canvas }) => {
    const disabled = canvas.getByRole('tab', { name: third })
    await expect(disabled).toHaveAttribute('aria-disabled', 'true')
    await fireEvent.click(disabled)
    await expect(disabled).toHaveAttribute('aria-selected', 'false')
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
})

export const UnderlinesTheSelectedTab = meta.story({
  render: (args) => <ProjectTabs {...args} list={{ variant: 'underline' }} />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const list = canvas.getByRole('tablist')
    const indicator = indicatorOf(canvasElement)
    const secondTab = canvas.getByRole('tab', { name: second })
    await userEvent.click(secondTab)
    await waitFor(() => {
      const bar = indicator.getBoundingClientRect()
      const tab = secondTab.getBoundingClientRect()
      expect(bar.height).toBe(2)
      expect(bar.left).toBeCloseTo(tab.left, 0)
      expect(bar.width).toBeCloseTo(tab.width, 0)
      expect(bar.bottom).toBeCloseTo(list.getBoundingClientRect().bottom + 1, 0)
    })
  },
})

export const MovesTheIndicatorToTheSelectedTab = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    const indicator = indicatorOf(canvasElement)
    const secondTab = canvas.getByRole('tab', { name: second })
    await userEvent.click(secondTab)
    await waitFor(() => {
      const bar = indicator.getBoundingClientRect()
      const tab = secondTab.getBoundingClientRect()
      expect(bar.left).toBeCloseTo(tab.left, 0)
      expect(bar.width).toBeCloseTo(tab.width, 0)
      expect(bar.height).toBeCloseTo(tab.height, 0)
    })
  },
})

export const TabSizeOverridesTheListSize = meta.story({
  render: (args) => (
    <ProjectTabs {...args} list={{ size: 'sm' }} secondTabSize="lg" />
  ),
  play: async ({ canvas }) => {
    const heightOf = (name: string) =>
      canvas.getByRole('tab', { name }).getBoundingClientRect().height
    await expect(heightOf(second)).toBeGreaterThan(heightOf(first))
  },
})

export const PlacesTheListBesideThePanel = meta.story({
  args: { orientation: 'vertical' },
  play: async ({ canvas }) => {
    const list = canvas.getByRole('tablist').getBoundingClientRect()
    const panel = canvas.getByRole('tabpanel').getBoundingClientRect()
    await expect(panel.top).toBeCloseTo(list.top, 0)
    await expect(panel.left).toBeGreaterThanOrEqual(list.right)
  },
})

export const UpAndDownArrowsMoveFocusWhenVertical = meta.story({
  args: { orientation: 'vertical' },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('tablist')).toHaveAttribute(
      'aria-orientation',
      'vertical',
    )
    await userEvent.tab()
    await userEvent.keyboard('{ArrowDown}')
    await expect(canvas.getByRole('tab', { name: second })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('tab', { name: second })).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(canvas.getByRole('tab', { name: first })).toHaveFocus()
  },
})

export const ShowsFocusRingFromKeyboard = meta.story({
  play: async ({ canvas, userEvent }) => {
    const tab = canvas.getByRole('tab', { name: first })
    await expect(getComputedStyle(tab).boxShadow).toBe('none')
    await expect(hasForcedColorsOutline(tab)).toBe(false)
    await userEvent.tab()
    await expect(tab).toHaveFocus()
    await expect(tab.matches(':focus-visible')).toBe(true)
    await waitFor(() =>
      expect(getComputedStyle(tab).boxShadow).not.toBe('none'),
    )
    await expect(hasForcedColorsOutline(tab)).toBe(true)
  },
})
