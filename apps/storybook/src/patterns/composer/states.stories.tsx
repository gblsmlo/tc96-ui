import { ArrowUpIcon } from '@phosphor-icons/react'
import {
  Composer,
  ComposerActionGroup,
  ComposerActions,
  ComposerInput,
  ComposerSubmit,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { fn } from 'storybook/test'
import { ComposerCanvas, composerControls } from './composer-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  args: { onSubmit: fn() },
  component: Composer,
  decorators: [ComposerCanvas],
  parameters: { controls: composerControls },
  render: (args) => (
    <Composer {...args}>
      <ComposerInput aria-label="Message" placeholder="Write a message…" />
      <ComposerActions>
        <ComposerActionGroup align="end">
          <ComposerSubmit
            render={
              <Button aria-label="Send message" size="icon">
                <ArrowUpIcon aria-hidden="true" />
              </Button>
            }
          />
        </ComposerActionGroup>
      </ComposerActions>
    </Composer>
  ),
  tags: ['!autodocs'],
  title: 'Patterns/Composer/States',
})

/** The draft cannot be edited or sent. */
export const Disabled = meta.story({
  args: { disabled: true },
})

/** The draft stays selectable, and the user cannot change it. */
export const ReadOnly = meta.story({
  args: {
    defaultValue: [{ text: 'Sent drafts stay selectable.', type: 'text' }],
    readOnly: true,
  },
})
