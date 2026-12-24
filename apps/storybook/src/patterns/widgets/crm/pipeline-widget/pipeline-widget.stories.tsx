import { PipelineWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { pipelineWidgetArgs } from './pipeline-widget-fixtures.tsx'

const meta = preview.meta({
  args: pipelineWidgetArgs,
  component: PipelineWidget,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/CRM/PipelineWidget',
})

export const Default = meta.story()
