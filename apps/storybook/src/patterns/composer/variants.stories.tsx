import { ArrowUpIcon, UserIcon, UsersThreeIcon } from '@phosphor-icons/react'
import {
  Composer,
  ComposerActionGroup,
  ComposerActions,
  ComposerInput,
  ComposerSubmit,
  ComposerToken,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { fn } from 'storybook/test'
import {
  ComposerCanvas,
  composerControls,
  mentionDraft,
} from './composer-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  args: { defaultValue: mentionDraft, onSubmit: fn() },
  component: Composer,
  decorators: [ComposerCanvas],
  parameters: { controls: composerControls },
  render: (args) => (
    <Composer {...args}>
      <ComposerInput
        aria-label="Message"
        placeholder="Write a message…"
        renderToken={(token) => (
          <ComposerToken
            icon={
              token.kind === 'team' ? (
                <UsersThreeIcon aria-hidden="true" />
              ) : (
                <UserIcon aria-hidden="true" />
              )
            }
            token={token}
            variant="chip"
          />
        )}
      />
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
  title: 'Patterns/Composer/Variants',
})

/** Shows each mention as a tinted chip with an icon. */
export const TokenChip = meta.story()
