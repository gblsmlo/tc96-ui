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
  title: 'Patterns/Composer/Layouts',
})

/** For a short message in little height; the actions go under the input once the text wraps. */
export const ActionsBesideInput = meta.story({
  args: { layout: 'adaptive' },
})
