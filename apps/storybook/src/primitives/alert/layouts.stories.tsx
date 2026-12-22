import { Alert } from '@tc96/primitives/alert'
import preview from '../../../.storybook/preview'
import {
  AlertCanvas,
  AlertParts,
  AlertStackedParagraphs,
  alertArgs,
} from './alert-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Alert/Layouts',
  component: Alert,
  tags: ['!autodocs'],
  decorators: [AlertCanvas],
  args: { ...alertArgs },
  argTypes: { children: { control: false } },
})

/** When the title already says the status and an icon adds nothing. */
export const WithoutIcon = meta.story({
  args: { children: <AlertParts icon={false} /> },
})

/** When the title says it all and no detail is needed. */
export const WithoutDescription = meta.story({
  args: { children: <AlertParts description={false} /> },
})

/** When one sentence carries the whole message. */
export const WithoutTitle = meta.story({
  args: { children: <AlertParts title={false} /> },
})

/** When the user can act on the message right from it. */
export const WithActions = meta.story({
  args: { children: <AlertParts action /> },
})

/** When the description needs more than one paragraph. */
export const StackedParagraphs = meta.story({
  args: { children: <AlertStackedParagraphs /> },
})
