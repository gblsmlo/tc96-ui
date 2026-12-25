import { FlowStepLibrary } from '@tc96/patterns'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import {
  ComposedStepLibrary,
  EditorFrame,
  fullScreen,
  stepLibraryArgs,
  stepLibraryArgTypes,
  type StepLibraryStoryArgs,
} from './step-library-fixtures'

const meta = preview.type<{ args: StepLibraryStoryArgs }>().meta({
  args: stepLibraryArgs,
  argTypes: stepLibraryArgTypes,
  component: metaComponent<StepLibraryStoryArgs>(FlowStepLibrary),
  decorators: [EditorFrame],
  parameters: fullScreen,
  render: (args) => <ComposedStepLibrary {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Flow/Step Library/States',
})

/** For a flow the user may see and not change. */
export const Disabled = meta.story({ args: { disabled: true } })

/** The panel is narrow; each step keeps its icon and its name for a screen reader. */
export const Closed = meta.story({ args: { collapsed: true, runCard: false } })

/** The step types are on their way. */
export const Loading = meta.story({ args: { loading: true } })

/** There is no step type to add; the message says so. */
export const Empty = meta.story({ args: { empty: true } })
