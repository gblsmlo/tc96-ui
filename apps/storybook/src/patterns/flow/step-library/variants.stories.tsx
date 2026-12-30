import { FlowRunCard, FlowStepLibrary } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  flowRunCardLabels,
  flowStepLibraryLabels,
} from '../fixtures/flow-texts.ts'
import {
  EditorFrame,
  failedRun,
  notRunRun,
  passedRun,
  fullScreen,
  stepLibraryControls,
  workflowStepGroups,
} from './step-library-fixtures'

const meta = preview.meta({
  args: {
    children: <FlowRunCard labels={flowRunCardLabels} run={failedRun} />,
    groups: workflowStepGroups,
    labels: flowStepLibraryLabels,
    onAdd: fn(),
  },
  component: FlowStepLibrary,
  decorators: [EditorFrame],
  parameters: { ...fullScreen, controls: stepLibraryControls },
  tags: ['!autodocs'],
  title: 'Patterns/Flow/Step Library/Variants',
})

/** One row per step, with its description. */
export const List = meta.story({ args: { layout: 'list' } })

/** For a last run that finished every step. */
export const RunCardSucceeded = meta.story({
  args: {
    children: <FlowRunCard labels={flowRunCardLabels} run={passedRun} />,
  },
})

/** For a flow that never ran. */
export const RunCardNotRun = meta.story({
  args: {
    children: <FlowRunCard labels={flowRunCardLabels} run={notRunRun} />,
  },
})
