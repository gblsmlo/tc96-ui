import { RecordStatusItem, RecordStatusList } from '@tc96/patterns'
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
  subcomponents: { RecordStatusItem },
  tags: ['autodocs'],
  title: 'Patterns/StatusList',
})

export const Default = meta.story()
