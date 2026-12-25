import { FlowStepDock } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import { fullScreen } from '../canvas/canvas-fixtures'
import {
  ComposedStepDock,
  stepDockArgs,
  type StepDockStoryArgs,
} from './step-dock-fixtures'

const meta = preview.type<{ args: StepDockStoryArgs }>().meta({
  args: stepDockArgs,
  component: metaComponent<StepDockStoryArgs>(FlowStepDock),
  parameters: fullScreen,
  render: (args) => <ComposedStepDock {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Flow/Step Dock/States',
})

/** For a flow the user may see and not change. */
export const Disabled = meta.story({ args: { disabled: true } })
