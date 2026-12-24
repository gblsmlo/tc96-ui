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
  title: 'Patterns/Properties/TagsProperty/States',
})

/** No tag yet; the add button shows its icon and label. */
export const Empty = meta.story({ args: { value: [] } })

/** The tags with no way to add or remove. */
export const ReadOnly = meta.story({ args: { readOnly: true } })

/** The add and remove buttons are off. */
export const Disabled = meta.story({ args: { disabled: true } })
