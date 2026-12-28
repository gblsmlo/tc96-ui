import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Runtimes1 as Runtimes1Block,
  type Runtimes1Props,
} from '@tc96/blocks/data/runtimes/runtimes-1'
import { fn } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { storedStory } from '../shared/stored-story.ts'
import { runtimesResource } from './fixtures/runtimes-api.ts'
import { runtimeKinds, runtimes } from './fixtures/runtimes.ts'

const meta = {
  args: {
    catalogs: { kinds: runtimeKinds },
    onAction: fn(),
    onStateChange: fn(),
    pageCount: 1,
    records: runtimes,
    total: runtimes.length,
  },
  component: metaComponent<Runtimes1Props>(Runtimes1Block),
  parameters: { layout: 'padded' },
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Runtimes1Block}
      resource={runtimesResource}
    />
  ),
  title: 'Blocks/Data/Runtimes',
} satisfies Meta<Runtimes1Props>

export default meta

export const Runtimes1: StoryObj<typeof meta> = {
  ...storedStory(runtimesResource),
  name: 'Runtimes1',
}
