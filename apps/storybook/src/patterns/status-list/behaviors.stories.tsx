import { RecordStatusList } from '@tc96/patterns'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import { StatusListCanvas } from './status-list-fixtures'
import {
  LookupInProgress,
  statusListArgs,
  type StatusListStoryArgs,
} from './status-list-harness'

const meta = preview.type<{ args: StatusListStoryArgs }>().meta({
  args: statusListArgs,
  component: metaComponent<StatusListStoryArgs>(RecordStatusList),
  decorators: [StatusListCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/StatusList/Behaviors',
})

export const AnnouncesTheStatusAndNotTheDetail = meta.story({
  render: () => <LookupInProgress />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const announcer = canvasElement.querySelector('[aria-live="polite"]')

    await userEvent.click(canvas.getByRole('button', { name: 'Passar 10 s' }))
    await expect(canvas.getByText('há 10 s')).toBeVisible()
    await expect(announcer).toBeEmptyDOMElement()

    await userEvent.click(canvas.getByRole('button', { name: 'Responder' }))
    await expect(announcer).toHaveTextContent('DataJud respondeu')
  },
})
