import { Empty } from '@tc96/primitives/empty'
import preview from '../../../.storybook/preview'
import {
  actionPair,
  descriptionWithLink,
  EmptyCanvas,
  EmptyParts,
  emptyArgs,
  inputAndAction,
} from './empty-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Empty/Layouts',
  component: Empty,
  tags: ['!autodocs'],
  decorators: [EmptyCanvas],
  args: emptyArgs,
})

/** When a picture would compete with the rest of the screen. */
export const WithoutMedia = meta.story({
  args: { children: <EmptyParts media={false} /> },
})

/** When the reader cannot do anything about the empty region. */
export const WithoutActions = meta.story({
  args: { children: <EmptyParts actions={null} /> },
})

/** For a small region where one line is enough. */
export const TitleOnly = meta.story({
  args: {
    children: <EmptyParts actions={null} description={null} media={false} />,
  },
})

/** When a sentence says it without a heading. */
export const DescriptionOnly = meta.story({
  args: { children: <EmptyParts media={false} title="" /> },
})

/** When there are two ways out of the empty region. */
export const ActionsSideBySide = meta.story({
  args: { children: <EmptyParts actions={actionPair} /> },
})

/** When the first item can be created on the spot. */
export const InputAboveAction = meta.story({
  args: { children: <EmptyParts actions={inputAndAction} /> },
})

/** When the reader may want to learn more before acting. */
export const LinkInDescription = meta.story({
  args: { children: <EmptyParts description={descriptionWithLink} /> },
})
