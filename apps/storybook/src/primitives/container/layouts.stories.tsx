import { Container } from '@tc96/primitives/container'
import preview from '../../../.storybook/preview'
import { ContainerCanvas, containerArgs } from './container-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Container/Layouts',
  component: Container,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
  decorators: [ContainerCanvas],
  args: containerArgs,
})

/** When the content has to reach the edges, or its parent already adds space. */
export const WithoutPadding = meta.story({ args: { padded: false } })
