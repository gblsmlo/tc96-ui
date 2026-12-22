import { Accordion, type AccordionPrimitive } from '@tc96/primitives/accordion'
import { expect, fireEvent, fn, isInaccessible, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  AccordionCanvas,
  accordionItems,
  ComposedAccordion,
} from './accordion-fixtures.tsx'

const [first, second, third] = accordionItems

const triggerPress = expect.objectContaining({ reason: 'trigger-press' })

const chevronOf = (trigger: HTMLElement) =>
  trigger.querySelector('[data-slot="accordion-indicator"]') as HTMLElement

type ItemArgs = {
  onItemOpenChange?: AccordionPrimitive.Item.Props['onOpenChange']
}

const meta = preview.meta({
  title: 'Primitives/Accordion/Behaviors',
  component: Accordion,
  tags: ['!autodocs'],
  decorators: [AccordionCanvas],
  args: { onValueChange: fn() },
  render: (args) => <ComposedAccordion {...args} />,
})

export const TogglesOnClick = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: first.title })
    await expect(canvas.queryByText(first.content)).toBeNull()
    await userEvent.click(trigger)
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['first'],
      triggerPress,
    )
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await waitFor(() => expect(canvas.getByText(first.content)).toBeVisible())
    await userEvent.click(trigger)
    await expect(args.onValueChange).toHaveBeenLastCalledWith([], triggerPress)
    await waitFor(() => expect(canvas.queryByText(first.content)).toBeNull())
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  },
})

export const TogglesOnEnter = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: first.title })
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await waitFor(() => expect(canvas.getByText(first.content)).toBeVisible())
  },
})

export const TogglesOnSpace = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: first.title })
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await waitFor(() => expect(canvas.getByText(first.content)).toBeVisible())
  },
})

export const KeepsOnlyOneItemOpen = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const firstTrigger = canvas.getByRole('button', { name: first.title })
    const secondTrigger = canvas.getByRole('button', { name: second.title })
    await userEvent.click(firstTrigger)
    await waitFor(() => expect(canvas.getByText(first.content)).toBeVisible())
    await userEvent.click(secondTrigger)
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['second'],
      triggerPress,
    )
    await expect(secondTrigger).toHaveAttribute('aria-expanded', 'true')
    await waitFor(() => expect(canvas.getByText(second.content)).toBeVisible())
    await waitFor(() => expect(canvas.queryByText(first.content)).toBeNull())
    await expect(firstTrigger).toHaveAttribute('aria-expanded', 'false')
  },
})

export const KeepsOtherItemsOpenWhenMultiple = meta.story({
  args: { multiple: true },
  play: async ({ args, canvas, userEvent }) => {
    const firstTrigger = canvas.getByRole('button', { name: first.title })
    const secondTrigger = canvas.getByRole('button', { name: second.title })
    await userEvent.click(firstTrigger)
    await userEvent.click(secondTrigger)
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['first', 'second'],
      triggerPress,
    )
    await waitFor(() => expect(canvas.getByText(first.content)).toBeVisible())
    await waitFor(() => expect(canvas.getByText(second.content)).toBeVisible())
    await userEvent.click(firstTrigger)
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['second'],
      triggerPress,
    )
    await expect(secondTrigger).toHaveAttribute('aria-expanded', 'true')
  },
})

export const OpensTheItemNamedByDefaultValue = meta.story({
  args: { defaultValue: ['second'] },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: second.title }),
    ).toHaveAttribute('aria-expanded', 'true')
    await expect(canvas.queryByText(first.content)).toBeNull()
    await expect(canvas.getByText(second.content)).toBeVisible()
  },
})

export const KeepsItsStateWhenControlled = meta.story({
  args: { value: [] },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: first.title })
    await userEvent.click(trigger)
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['first'],
      triggerPress,
    )
    await expect(canvas.queryByText(first.content)).toBeNull()
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  },
})

export const ReportsTheOpenStateOfAnItem = meta
  .type<{ args: ItemArgs }>()
  .story({
    args: { onItemOpenChange: fn() },
    play: async ({ args, canvas, userEvent }) => {
      const trigger = canvas.getByRole('button', { name: first.title })
      await userEvent.click(trigger)
      await expect(args.onItemOpenChange).toHaveBeenLastCalledWith(
        true,
        triggerPress,
      )
      await expect(args.onValueChange).toHaveBeenCalledOnce()
      await userEvent.click(trigger)
      await expect(args.onItemOpenChange).toHaveBeenLastCalledWith(
        false,
        triggerPress,
      )
    },
  })

export const ArrowKeysLeaveFocusOnTheTrigger = meta.story({
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: first.title })
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{End}')
    await expect(trigger).toHaveFocus()
  },
})

export const ArrowKeysLeaveFocusOnTheTriggerWhenHorizontal = meta.story({
  args: { orientation: 'horizontal' },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: first.title })
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(trigger).toHaveFocus()
  },
})

export const PutsEachTriggerInAHeading = meta.story({
  play: async ({ canvas }) => {
    const headings = canvas.getAllByRole('heading', { level: 3 })
    await expect(headings.map((heading) => heading.textContent)).toEqual(
      accordionItems.map(({ title }) => title),
    )
  },
})

export const NamesThePanelAfterItsTrigger = meta.story({
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: first.title })
    await userEvent.click(trigger)
    const region = await canvas.findByRole('region', { name: first.title })
    await expect(region).toHaveTextContent(first.content)
    await expect(trigger).toHaveAttribute('aria-controls', region.id)
  },
})

export const HidesTheChevronFromAssistiveTechnology = meta.story({
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: first.title })
    await expect(isInaccessible(chevronOf(trigger))).toBe(true)
  },
})

export const KeepsTheChevronAtTheTrailingEdge = meta.story({
  render: (args) => <ComposedAccordion {...args} icons />,
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: first.title })
    await expect(chevronOf(trigger).getBoundingClientRect().right).toBe(
      trigger.getBoundingClientRect().right,
    )
  },
})

export const GrowsThePanelToFitItsContent = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: first.title }))
    const panel = await canvas.findByRole('region', { name: first.title })
    const heightOf = () => panel.getBoundingClientRect().height
    await waitFor(() => {
      expect(heightOf()).toBeGreaterThan(0)
      expect(heightOf()).toBeCloseTo(panel.scrollHeight, 0)
    })
    await expect(heightOf()).toBeCloseTo(panel.scrollHeight, 0)
  },
})

export const AddsPanelClassNamePaddingToTheContent = meta.story({
  args: { defaultValue: ['first'] },
  render: (args) => <ComposedAccordion {...args} panelClassName="pb-12" />,
  play: async ({ canvas }) => {
    const panel = canvas.getByRole('region', { name: first.title })
    const text = document.createRange()
    text.selectNodeContents(canvas.getByText(first.content))
    await waitFor(() =>
      expect(
        panel.getBoundingClientRect().bottom -
          text.getBoundingClientRect().bottom,
      ).toBeGreaterThanOrEqual(48),
    )
  },
})

export const DisabledIgnoresClicks = meta.story({
  args: { disabled: true },
  play: async ({ args, canvas }) => {
    const trigger = canvas.getByRole('button', { name: first.title })
    await expect(trigger).toHaveAttribute('aria-disabled', 'true')
    await fireEvent.click(trigger)
    await expect(canvas.queryByText(first.content)).toBeNull()
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
})

export const DisabledIgnoresEnterAndSpace = meta.story({
  args: { disabled: true },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: first.title })
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  },
})

export const DisabledItemIgnoresClicks = meta.story({
  render: (args) => <ComposedAccordion {...args} disabledItem />,
  play: async ({ args, canvas }) => {
    const trigger = canvas.getByRole('button', { name: third.title })
    await expect(trigger).toHaveAttribute('aria-disabled', 'true')
    await fireEvent.click(trigger)
    await expect(canvas.queryByText(third.content)).toBeNull()
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
})

export const OpensOtherItemsBesideADisabledOne = meta.story({
  render: (args) => <ComposedAccordion {...args} disabledItem />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: first.title }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['first'],
      triggerPress,
    )
    await waitFor(() => expect(canvas.getByText(first.content)).toBeVisible())
  },
})

export const KeepsClosedPanelsMounted = meta.story({
  args: { keepMounted: true },
  play: async ({ canvas, userEvent }) => {
    const content = canvas.getByText(first.content)
    await expect(content).not.toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: first.title }))
    await waitFor(() => expect(content).toBeVisible())
    await expect(canvas.getByText(first.content)).toBe(content)
  },
})

export const OpensTheItemThePageSearchFinds = meta.story({
  args: { hiddenUntilFound: true },
  play: async ({ args, canvas }) => {
    const content = canvas.getByText(second.content)
    await expect(content.parentElement).toHaveAttribute('hidden', 'until-found')
    content.dispatchEvent(new Event('beforematch', { bubbles: true }))
    await waitFor(() =>
      expect(args.onValueChange).toHaveBeenCalledWith(
        ['second'],
        expect.anything(),
      ),
    )
    await waitFor(() => expect(canvas.getByText(second.content)).toBeVisible())
  },
})

export const ShowsFocusRingFromKeyboard = meta.story({
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: first.title })
    await expect(getComputedStyle(trigger).boxShadow).toBe('none')
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await expect(trigger.matches(':focus-visible')).toBe(true)
    await waitFor(() =>
      expect(getComputedStyle(trigger).boxShadow).not.toBe('none'),
    )
  },
})
