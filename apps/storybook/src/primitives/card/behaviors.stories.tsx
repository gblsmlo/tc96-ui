import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card } from '@tc96/primitives/card'
import { expect } from 'storybook/test'
import {
  CardCanvas,
  CardWithAction,
  CardWithHeaderAndFooterActions,
  cardDescription,
  cardTitle,
  SampleCard,
} from './card-fixtures.tsx'

const meta = {
  title: 'Primitives/Card/Behaviors',
  component: Card,
  tags: ['!autodocs'],
  argTypes: { render: { control: false } },
  decorators: [
    (Story) => (
      <CardCanvas>
        <Story />
      </CardCanvas>
    ),
  ],
  render: (args) => <SampleCard {...args} />,
} satisfies Meta<typeof Card>

export default meta

type Story = StoryObj<typeof meta>

export const TitleIsNotAHeading: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText(cardTitle)).toBeVisible()
    await expect(canvas.queryByRole('heading')).toBeNull()
  },
}

export const RendersASectionWhenGivenOne: Story = {
  args: { 'aria-labelledby': 'card-title', render: <section /> },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: cardTitle })).toBeVisible()
  },
}

export const ActionSitsBesideTheTitle: Story = {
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
}

export const FocusMovesFromHeaderActionToFooterActions: Story = {
  render: (args) => <CardWithHeaderAndFooterActions {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Edit' })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Cancel' })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Save' })).toHaveFocus()
  },
}
