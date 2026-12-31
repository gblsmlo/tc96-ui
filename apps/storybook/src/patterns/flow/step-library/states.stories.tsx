import { FlowRunCard, FlowStepLibrary } from '@tc96/patterns'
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
  tags: ['!autodocs'],
  title: 'Patterns/Flow/Step Library/States',
})

/** For a flow the user may see and not change. */
export const Disabled = meta.story({ args: { disabled: true } })

/** The panel is narrow; each step keeps its icon and its name for a screen reader. */
export const Closed = meta.story({
  args: { children: undefined, collapsed: true },
})

/** The step types are on their way. */
export const Loading = meta.story({ args: { loading: true } })

/** There is no step type to add; the message says so. */
export const Empty = meta.story({ args: { groups: [] } })
