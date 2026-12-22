import { InputGroup } from '@tc96/primitives/input-group'
import { expect, fn, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  DisabledSearchBeforeNeighbour,
  InputGroupCanvas,
  type SearchButtonArgs,
  SearchGroup,
  SearchGroupWithButton,
  StackedSearchGroups,
  TextareaGroup,
  WebsiteField,
} from './input-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/InputGroup/Behaviors',
  component: InputGroup,
  tags: ['!autodocs'],
  decorators: [InputGroupCanvas],
  render: (args) => <SearchGroup {...args} />,
})

export const TakesTypedText = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('searchbox', { name: 'Search' })
    await userEvent.type(input, 'tokens')
    await expect(input).toHaveValue('tokens')
  },
})

export const IsAnnouncedAsANamedGroup = meta.story({
  args: { 'aria-label': 'Search the docs' },
  play: async ({ canvas }) => {
    const group = canvas.getByRole('group', { name: 'Search the docs' })
    await expect(
      within(group).getByRole('searchbox', { name: 'Search' }),
    ).toBeVisible()
  },
})

export const PlacesAStartAddonBeforeTheInput = meta.story({
  render: (args) => <SearchGroup {...args} icon={false} textBefore="docs/" />,
  play: async ({ canvas }) => {
    const input = canvas.getByRole('searchbox', { name: 'Search' })
    const addon = canvas.getByText('docs/').getBoundingClientRect()
    await expect(addon.right).toBeLessThanOrEqual(
      input.getBoundingClientRect().left,
    )
  },
})

export const StacksBlockAddonsAboveAndBelowTheInput = meta.story({
  render: (args) => <StackedSearchGroups {...args} />,
  play: async ({ canvas }) => {
    const above = canvas.getByText('Text above').getBoundingClientRect()
    const below = canvas.getByText('Text below').getBoundingClientRect()
    const upper = canvas
      .getByRole('searchbox', { name: 'Above' })
      .getBoundingClientRect()
    const lower = canvas
      .getByRole('searchbox', { name: 'Below' })
      .getBoundingClientRect()
    await expect(above.bottom).toBeLessThanOrEqual(upper.top)
    await expect(below.top).toBeGreaterThanOrEqual(lower.bottom)
  },
})

export const FocusesTheInputWhenAnAddonIsClicked = meta.story({
  render: (args) => <SearchGroup {...args} textAfter="12 results" />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('searchbox', { name: 'Search' })
    await expect(input).not.toHaveFocus()
    await userEvent.click(canvas.getByText('12 results'))
    await expect(input).toHaveFocus()
  },
})

export const LeavesFocusOnAButtonInAnAddon = meta
  .type<{ args: SearchButtonArgs }>()
  .story({
    args: { onSearch: fn() },
    render: (args) => <SearchGroupWithButton {...args} />,
    play: async ({ args, canvas, userEvent }) => {
      const button = canvas.getByRole('button', { name: 'Search' })
      await userEvent.click(button)
      await expect(args.onSearch).toHaveBeenCalledOnce()
      await expect(
        canvas.getByRole('searchbox', { name: 'Query' }),
      ).not.toHaveFocus()
      await expect(button).toHaveFocus()
    },
  })

export const DisabledIsSkippedByTab = meta.story({
  render: (args) => <DisabledSearchBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('searchbox', { name: 'Search' })
    await expect(input).toBeDisabled()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

export const TakesItsNameAndDescriptionFromTheField = meta.story({
  render: (args) => <WebsiteField {...args} />,
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Website' })
    await expect(input).toHaveAccessibleDescription(
      'Shown on your public profile.',
    )
  },
})

export const MarksItsInputFocusedAndFilledWhileTyping = meta.story({
  render: (args) => <WebsiteField {...args} />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Website' })
    await expect(input).not.toHaveAttribute('data-filled')
    await userEvent.type(input, 'acme.com')
    await expect(input).toHaveAttribute('data-focused')
    await expect(input).toHaveAttribute('data-filled')
  },
})

export const ShowsFocusRingFromKeyboard = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('searchbox', { name: 'Search' })
    const group = canvas.getByRole('group')
    const restingShadow = getComputedStyle(group).boxShadow
    await userEvent.tab()
    await expect(input).toHaveFocus()
    await waitFor(() =>
      expect(getComputedStyle(group).boxShadow).toContain('0px 0px 0px 3px'),
    )
    await expect(getComputedStyle(group).boxShadow).not.toBe(restingShadow)
  },
})

export const DisabledTurnsOffTheInputAndItsButton = meta.story({
  args: { disabled: true },
  render: (args) => <SearchGroupWithButton {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('group')).toHaveAttribute(
      'aria-disabled',
      'true',
    )
    await expect(canvas.getByRole('searchbox')).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Search' })).toBeDisabled()
    await userEvent.tab()
    await expect(document.body).toHaveFocus()
  },
})

export const DisabledTurnsOffTheTextareaAndItsButton = meta.story({
  args: { disabled: true },
  render: (args) => <TextareaGroup {...args} />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('textbox', { name: 'Comment' }),
    ).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Send' })).toBeDisabled()
  },
})
