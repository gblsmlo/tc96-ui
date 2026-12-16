import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card } from '@tc96/primitives/card'
import {
  CardCanvas,
  CardWithAction,
  CardWithFooterActions,
  CardWithoutFooter,
  CardWithoutPanel,
  CardWithSeparators,
} from './card-fixtures.tsx'

const meta = {
  title: 'Primitives/Card/Layouts',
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
} satisfies Meta<typeof Card>

export default meta

type Story = StoryObj<typeof meta>

/** When the card has one action that applies to the whole card, such as editing it. */
export const ActionBesideTitle: Story = {
  render: (args) => <CardWithAction {...args} />,
}

/** When the header and the footer should read as separate sections from the content. */
export const BordersBetweenSections: Story = {
  render: (args) => <CardWithSeparators {...args} />,
}

/** When the header and the footer say all there is, with no body. */
export const WithoutPanel: Story = {
  render: (args) => <CardWithoutPanel {...args} />,
}

/** When the card has no note or action to close it. */
export const WithoutFooter: Story = {
  render: (args) => <CardWithoutFooter {...args} />,
}

/** When the card ends with the actions that confirm or discard its content. */
export const ActionsInFooter: Story = {
  render: (args) => <CardWithFooterActions {...args} />,
}
