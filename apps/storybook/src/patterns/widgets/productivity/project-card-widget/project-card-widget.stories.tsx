import { ProjectCardWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import {
  projectCardWidgetArgs,
  EditableProject,
} from './project-card-widget-fixtures.tsx'

const meta = preview.meta({
  args: projectCardWidgetArgs,
  component: ProjectCardWidget,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Productivity/ProjectCardWidget',
})

export const Default = meta.story({
  render: (args) => <EditableProject {...args} />,
})
