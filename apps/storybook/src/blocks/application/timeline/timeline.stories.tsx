import type { Meta, StoryObj } from '@storybook/react-vite'
import { Timeline1 as Timeline1Block } from '@tc96/blocks/application/timeline/timeline-1'
import { fn } from 'storybook/test'
import { events } from './fixtures/timeline-1.ts'
import { Timeline2 as Timeline2Block } from '@tc96/blocks/application/timeline/timeline-2'
import { releases } from './fixtures/timeline-2.ts'
import { Timeline3 as Timeline3Block } from '@tc96/blocks/application/timeline/timeline-3'
import { approvalSteps, currentStepId } from './fixtures/timeline-3.ts'
import { Timeline4 as Timeline4Block } from '@tc96/blocks/application/timeline/timeline-4'
import { activityEntries } from './fixtures/timeline-4.ts'
import { timeline1PtBr } from '../../../vocabulary/pt-br/blocks/application/timeline/timeline-1.ts'
import { timeline2PtBr } from '../../../vocabulary/pt-br/blocks/application/timeline/timeline-2.ts'
import { timeline3PtBr } from '../../../vocabulary/pt-br/blocks/application/timeline/timeline-3.ts'
import { timeline4PtBr } from '../../../vocabulary/pt-br/blocks/application/timeline/timeline-4.ts'

const meta = {
  component: Timeline1Block,
  parameters: { layout: 'padded' },
  subcomponents: {
    Timeline2: Timeline2Block,
    Timeline3: Timeline3Block,
    Timeline4: Timeline4Block,
  },
  title: 'Blocks/Application/Timeline',
} satisfies Meta<typeof Timeline1Block>

export default meta

export const Timeline1: StoryObj<typeof Timeline1Block> = {
  args: { ...timeline1PtBr, events, onRetry: fn() },
  name: 'Timeline1',
}

export const Timeline2: StoryObj<typeof Timeline2Block> = {
  args: {
    onRetry: fn(),
    releases,
  },
  name: 'Timeline2',
  render: (args) => (
    <Timeline2Block {...timeline2PtBr} locale="pt-BR" {...args} />
  ),
}

export const Timeline3: StoryObj<typeof Timeline3Block> = {
  args: {
    currentStepId,
    onApprove: fn(),
    onReject: fn(),
    onRetry: fn(),
    steps: approvalSteps,
  },
  name: 'Timeline3',
  render: (args) => <Timeline3Block {...timeline3PtBr} {...args} />,
}

export const Timeline4: StoryObj<typeof Timeline4Block> = {
  args: {
    entries: activityEntries,
    onOpenChange: fn(),
    onRetry: fn(),
    open: true,
  },
  name: 'Timeline4',
  render: (args) => <Timeline4Block {...timeline4PtBr} {...args} />,
}
