import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Modules1 as Modules1Block,
  type Modules1Props,
} from '@tc96/blocks/data/modules/modules-1'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'
import { modulesResource } from './fixtures/modules-api.ts'
import { modules, pageSize } from './fixtures/modules.ts'
import { savedPreferenceStory } from '../shared/saved-preference.tsx'

const meta = {
  args: {
    onAction: fn(),
    onStateChange: fn(),
    pageCount: Math.ceil(modules.length / pageSize),
    records: modules.slice(0, pageSize),
    search: '',
    total: modules.length,
  },
  component: metaComponent<Modules1Props>(Modules1Block),
  parameters: { layout: 'padded' },
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Modules1Block}
      resource={modulesResource}
    />
  ),
  title: 'Blocks/Data/Modules',
} satisfies Meta<Modules1Props>

export default meta

export const Modules1: StoryObj<typeof meta> = {
  ...storedStory(modulesResource),
  name: 'Modules1',
}

export const Modules1SavesThePreference: StoryObj<Modules1Props> =
  savedPreferenceStory(
    modulesResource,
    { pageSize: 50 },
    { render: meta.render },
  )
