import { ProjectCardWidget } from '@tc96/patterns'
import { expect, fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import {
  EditableProject,
  projectCardWidgetArgs,
} from './project-card-widget-fixtures.tsx'

const meta = preview.meta({
  args: { ...projectCardWidgetArgs, onSubtaskToggle: fn() },
  component: ProjectCardWidget,
  decorators: [WidgetCanvas],
  render: (args) => <EditableProject {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Widgets/Productivity/ProjectCardWidget/Behaviors',
})

export const CheckingASubtaskMovesTheProgress = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('checkbox', { name: 'Wireframe design' }),
    )
    await expect(args.onSubtaskToggle).toHaveBeenCalledOnce()
    await expect(args.onSubtaskToggle).toHaveBeenCalledWith('wireframe', true)
    await expect(
      canvas.getByRole('meter', { name: 'Progress' }),
    ).toHaveAttribute('aria-valuenow', '75')
  },
})
