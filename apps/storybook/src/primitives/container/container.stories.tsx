import { Container } from '@tc96/primitives/container'
import preview from '../../../.storybook/preview'
import { ContainerCanvas, containerArgs } from './container-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Container',
  component: Container,
  tags: ['autodocs'],
  parameters: {
    controls: { include: ['size', 'padded'] },
    docs: {
      description: {
        component:
          'Centers its content and limits its width. Use it to hold the content of a page. To lay items out inside it, use Stack or Grid.',
      },
    },
    layout: 'fullscreen',
  },
  decorators: [ContainerCanvas],
  args: containerArgs,
  argTypes: { render: { control: false } },
})

export const Default = meta.story()
