import { TagsProperty } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { metaComponent } from '../../../../test-utils/meta-component'
import {
  tagsArgs,
  tagsArgTypes,
  TagsCanvas,
  type TagsControls,
  ComposedTags,
} from './tags-fixtures'

const meta = preview.type<{ args: TagsControls }>().meta({
  args: tagsArgs,
  argTypes: tagsArgTypes,
  component: metaComponent<TagsControls>(TagsProperty),
  decorators: [TagsCanvas],
  render: (args) => <ComposedTags {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/Properties/TagsProperty/Layouts',
})

/** One trigger with the number of tags instead of the chips. */
export const Count = meta.story({ args: { display: 'count' } })
