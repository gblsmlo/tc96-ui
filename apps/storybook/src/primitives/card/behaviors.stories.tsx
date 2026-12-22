import { Card } from '@tc96/primitives/card'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  CardCanvas,
  CardDensityRow,
  CardWithAction,
  CardWithHeaderAndFooterActions,
  cardDescription,
  cardTitle,
  NestedCards,
  SampleCard,
} from './card-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Card/Behaviors',
  component: Card,
  tags: ['!autodocs'],
  decorators: [
    (Story) => (
      <CardCanvas>
        <Story />
      </CardCanvas>
    ),
  ],
  argTypes: { render: { control: false } },
  render: (args) => <SampleCard {...args} />,
})

const insetFromCard = (card: HTMLElement, content: HTMLElement) =>
  content.getBoundingClientRect().left -
  card.getBoundingClientRect().left -
  card.clientLeft

export const TitleIsNotAHeading = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText(cardTitle)).toBeVisible()
    await expect(canvas.queryByRole('heading')).toBeNull()
  },
})

export const RendersASectionWhenGivenOne = meta.story({
  args: { 'aria-labelledby': 'card-title', render: <section /> },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: cardTitle })).toBeVisible()
  },
})

export const ActionSitsBesideTheTitle = meta.story({
  render: (args) => <CardWithAction {...args} />,
  play: async ({ canvas }) => {
    const titleBox = canvas.getByText(cardTitle).getBoundingClientRect()
    const descriptionBox = canvas
      .getByText(cardDescription)
      .getBoundingClientRect()
    const action = canvas
      .getByRole('button', { name: 'Edit' })
      .getBoundingClientRect()
    await expect(descriptionBox.left).toBe(titleBox.left)
    await expect(descriptionBox.top).toBeGreaterThan(titleBox.bottom)
    await expect(action.top).toBe(titleBox.top)
    await expect(action.left).toBeGreaterThan(descriptionBox.right)
    await expect(action.left).toBeGreaterThan(titleBox.right)
  },
})

export const FocusMovesFromHeaderActionToFooterActions = meta.story({
  render: (args) => <CardWithHeaderAndFooterActions {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Edit' })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Cancel' })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Save' })).toHaveFocus()
  },
})

export const EachDensitySetsItsInnerSpace = meta.story({
  render: () => <CardDensityRow />,
  play: async ({ canvas }) => {
    const insets = ['compact', 'medium', 'comfortable'].map((density) =>
      insetFromCard(
        canvas.getByTestId(density),
        canvas.getByTestId(`${density}-content`),
      ),
    )
    await expect(insets).toEqual([16, 20, 24])
  },
})

export const NestedCardKeepsItsOwnDensity = meta.story({
  render: () => <NestedCards />,
  play: async ({ canvas }) => {
    const inner = canvas.getByTestId('inner')
    await expect(insetFromCard(canvas.getByTestId('outer'), inner)).toBe(16)
    await expect(
      insetFromCard(inner, canvas.getByTestId('inner-content')),
    ).toBe(24)
  },
})
