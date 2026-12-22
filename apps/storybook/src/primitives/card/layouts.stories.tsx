import { Card } from '@tc96/primitives/card'
import preview from '../../../.storybook/preview'
import {
  CardCanvas,
  CardWithAction,
  CardWithFooterActions,
  CardWithoutFooter,
  CardWithoutPanel,
  CardWithSeparators,
} from './card-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Card/Layouts',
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
})

/** When the card has one action that applies to the whole card, such as editing it. */
export const ActionBesideTitle = meta.story({
  render: (args) => <CardWithAction {...args} />,
})

/** When the header and the footer should read as separate sections from the content. */
export const BordersBetweenSections = meta.story({
  render: (args) => <CardWithSeparators {...args} />,
})

/** When the header and the footer say all there is, with no body. */
export const WithoutPanel = meta.story({
  render: (args) => <CardWithoutPanel {...args} />,
})

/** When the card has no note or action to close it. */
export const WithoutFooter = meta.story({
  render: (args) => <CardWithoutFooter {...args} />,
})

/** When the card ends with the actions that confirm or discard its content. */
export const ActionsInFooter = meta.story({
  render: (args) => <CardWithFooterActions {...args} />,
})
