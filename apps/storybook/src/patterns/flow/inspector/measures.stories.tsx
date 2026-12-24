import { FlowInspector } from '@tc96/patterns'
import { expect } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import {
  ComposedInspector,
  desktop,
  flowInspectorArgs,
  type FlowInspectorStoryArgs,
  InspectorFrame,
} from './inspector-fixtures'

const meta = preview.type<{ args: FlowInspectorStoryArgs }>().meta({
  args: flowInspectorArgs,
  component: metaComponent<FlowInspectorStoryArgs>(FlowInspector),
  decorators: [InspectorFrame],
  globals: desktop,
  parameters: { layout: 'padded' },
  render: (args) => <ComposedInspector {...args} />,
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Flow/Inspector/Measures',
})

const widthOfPanel = (canvasElement: HTMLElement) =>
  canvasElement.querySelector('aside')?.getBoundingClientRect().width

export const TakesTheWidthOfTheProp = meta.story({
  args: { width: '30rem' },
  play: async ({ canvasElement }) => {
    await expect(widthOfPanel(canvasElement)).toBe(480)
  },
})

export const TakesNoSpaceWhileClosed = meta.story({
  args: { open: false },
  play: async ({ canvasElement }) => {
    await expect(widthOfPanel(canvasElement)).toBe(0)
  },
})
