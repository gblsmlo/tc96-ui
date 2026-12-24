import {
  FlowCard,
  FlowCardAction,
  FlowCardBody,
  FlowCardDescription,
  FlowCardFooter,
  FlowCardHeader,
  FlowCardHeading,
  FlowCardMedia,
  FlowCardTitle,
} from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { CardFrame, StepCard } from './card-fixtures'

const meta = preview.meta({
  component: FlowCard,
  decorators: [CardFrame],
  render: (args) => <StepCard {...args} />,
  subcomponents: {
    FlowCardAction,
    FlowCardBody,
    FlowCardDescription,
    FlowCardFooter,
    FlowCardHeader,
    FlowCardHeading,
    FlowCardMedia,
    FlowCardTitle,
  },
  tags: ['autodocs'],
  title: 'Patterns/Flow/Card',
})

export const Default = meta.story()
