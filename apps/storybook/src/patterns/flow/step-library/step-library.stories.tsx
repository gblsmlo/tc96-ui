import {
  FlowRunCard,
  FlowStepLibrary,
  FlowStepLibraryGroup,
  FlowStepLibraryItem,
  FlowStepPicker,
} from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  EditorFrame,
  failedRun,
  fullScreen,
  stepLibraryControls,
  workflowStepGroups,
} from './step-library-fixtures'

const meta = preview.meta({
  args: {
    children: <FlowRunCard run={failedRun} />,
    groups: workflowStepGroups,
    onAdd: fn(),
  },
  component: FlowStepLibrary,
  decorators: [EditorFrame],
  parameters: { ...fullScreen, controls: stepLibraryControls },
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
