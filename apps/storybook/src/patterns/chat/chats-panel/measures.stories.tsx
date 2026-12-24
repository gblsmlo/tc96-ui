import {
  ChatsPanel,
  ChatsPanelItem,
  ChatsPanelItemSkeleton,
  chatsPanelSkeletonWidths,
} from '@tc96/patterns'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { expect } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import { heightOf } from '../../../test-utils/edges'
import {
  chatsPanelArgs,
  type ChatsPanelStoryArgs,
  ComposedChatsPanel,
  ListCanvas,
} from './chats-panel-fixtures'

const meta = preview.type<{ args: ChatsPanelStoryArgs }>().meta({
  args: chatsPanelArgs,
  component: metaComponent<ChatsPanelStoryArgs>(ChatsPanel),
  decorators: [ListCanvas],
  render: (args) => <ComposedChatsPanel {...args} />,
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Chat/Chats Panel/Measures',
})

const all = (canvasElement: HTMLElement, selector: string) => [
  ...canvasElement.querySelectorAll<HTMLElement>(selector),
]

const only = (canvasElement: HTMLElement, selector: string) => {
  const [element] = all(canvasElement, selector)
  if (!element) throw new Error(`No element matches ${selector}.`)
  return element
}

const widthOf = (element: Element) => element.getBoundingClientRect().width

export const ItemKeepsTheSizeOfTheAvatar = meta.story({
  render: () => (
    <ChatsPanelItem
      avatar={
        <Avatar>
          <AvatarFallback>MC</AvatarFallback>
        </Avatar>
      }
      name="Marina Costa"
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(widthOf(only(canvasElement, '[data-slot="avatar"]'))).toBe(32)
  },
})

export const SkeletonRowIsAsTallAsTheItem = meta.story({
  render: () => (
    <>
      <li>
        <ChatsPanelItemSkeleton />
      </li>
      <ChatsPanelItem
        avatar={<span className="block size-10" />}
        name="Marina Costa"
        preview="Consegue me mandar a proposta?"
        time="00:29"
      />
    </>
  ),
  play: async ({ canvas, canvasElement }) => {
    await expect(
      heightOf(only(canvasElement, '[data-slot="chats-panel-item-skeleton"]')),
    ).toBe(heightOf(canvas.getByRole('button', { name: /^Marina Costa/ })))
  },
})

export const SkeletonBarsTakeTheWidthOfTheirSize = meta.story({
  render: () => (
    <>
      {chatsPanelSkeletonWidths.map((width) => (
        <li key={width}>
          <ChatsPanelItemSkeleton nameWidth={width} previewWidth={width} />
        </li>
      ))}
    </>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      all(canvasElement, '[data-width]').map((bar) => [
        bar.dataset.width,
        widthOf(bar),
      ]),
    ).toEqual(
      [
        ['sm', 64],
        ['md', 96],
        ['lg', 128],
        ['xl', 176],
      ].flatMap((bar) => [bar, bar]),
    )
  },
})
