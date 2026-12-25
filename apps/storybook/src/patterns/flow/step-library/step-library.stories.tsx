import {
  FlowRunCard,
  FlowStepLibrary,
  FlowStepLibraryGroup,
  FlowStepLibraryItem,
  FlowStepPicker,
} from '@tc96/patterns'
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
  subcomponents: {
    FlowRunCard,
    FlowStepLibraryGroup,
    FlowStepLibraryItem,
    FlowStepPicker,
  },
  tags: ['autodocs'],
  title: 'Patterns/Flow/Step Library',
})

export const Default = meta.story()
