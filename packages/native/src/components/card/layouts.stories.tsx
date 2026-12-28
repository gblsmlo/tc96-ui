import type { Meta, StoryObj } from '@storybook/react-native'
import { Card } from './card'
import { SampleCard } from './card-fixtures'

const meta = {
  title: 'Primitives/Card/Layouts',
  component: Card,
} satisfies Meta<typeof Card>

export default meta

type Story = StoryObj<typeof meta>

/** When the card has one action that applies to the whole card, such as editing it. */
export const ActionBesideTitle: Story = {
  render: (args) => <SampleCard {...args} action />,
}

/** When the header and the footer should read as separate sections from the content. */
export const BordersBetweenSections: Story = {
  render: (args) => <SampleCard {...args} separators />,
}

/** When the header and the footer say all there is, with no body. */
export const WithoutPanel: Story = {
  render: (args) => <SampleCard {...args} panel={false} />,
}

/** When the card has no note or action to close it. */
export const WithoutFooter: Story = {
  render: (args) => <SampleCard {...args} footer="none" />,
}

/** When the card ends with the actions that confirm or discard its content. */
export const ActionsInFooter: Story = {
  render: (args) => <SampleCard {...args} footer="actions" />,
}
