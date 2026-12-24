import { RecordStatusList } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  ComposedStatusList,
  statusListArgs,
  statusListArgTypes,
  StatusListCanvas,
  type StatusListStoryArgs,
} from './status-list-fixtures'

const meta = preview.type<{ args: StatusListStoryArgs }>().meta({
  args: statusListArgs,
  argTypes: statusListArgTypes,
  component: metaComponent<StatusListStoryArgs>(RecordStatusList),
  decorators: [StatusListCanvas],
  render: (args) => <ComposedStatusList {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/StatusList/Variants',
})

/** For work that waits for its turn. */
export const ItemPending = meta.story({
  args: { detail: 'na fila', status: 'pending' },
})

/** For work that went wrong and the user may have to start again. */
export const ItemFailed = meta.story({
  args: { detail: 'não respondeu', status: 'failed' },
})
