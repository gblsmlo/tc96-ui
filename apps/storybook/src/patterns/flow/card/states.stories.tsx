import { FlowCard } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { CardFrame, RunCard, StepCard } from './card-fixtures'

const meta = preview.meta({
  component: FlowCard,
  decorators: [CardFrame],
  render: (args) => <StepCard {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Flow/Card/States',
})

/** The step in focus of the editor; its actions stay usable. */
export const Selected = meta.story({ args: { selected: true } })

/** The run is under way; the user waits for its result. */
export const Run = meta.story({
  render: (args) => <RunCard {...args} />,
})
