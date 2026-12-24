import { FlowStepLibrary } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import {
  ComposedStepLibrary,
  EditorFrame,
  stepLibraryArgs,
  stepLibraryArgTypes,
  type StepLibraryStoryArgs,
} from './step-library-fixtures'

const meta = preview.type<{ args: StepLibraryStoryArgs }>().meta({
  args: stepLibraryArgs,
  argTypes: stepLibraryArgTypes,
  component: metaComponent<StepLibraryStoryArgs>(FlowStepLibrary),
  decorators: [EditorFrame],
  parameters: { layout: 'padded' },
  render: (args) => <ComposedStepLibrary {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Flow/Step Library/Variants',
})

/** For a last run that finished every step. */
export const RunCardSucceeded = meta.story({ args: { run: 'success' } })

/** For a flow that never ran. */
export const RunCardNotRun = meta.story({ args: { run: 'not-run' } })
