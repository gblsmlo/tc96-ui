import { ArrowUpIcon } from '@phosphor-icons/react'
import {
  Composer,
  ComposerActionGroup,
  ComposerActions,
  ComposerInput,
  ComposerItem,
  ComposerList,
  ComposerPopup,
  ComposerStatus,
  ComposerSubmit,
  ComposerToken,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ComposerCanvas, composerControls } from './composer-fixtures'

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
  subcomponents: {
    ComposerActionGroup,
    ComposerActions,
    ComposerInput,
    ComposerItem,
    ComposerList,
    ComposerPopup,
    ComposerStatus,
    ComposerSubmit,
    ComposerToken,
  },
  tags: ['autodocs'],
  title: 'Patterns/Composer',
})

export const Default = meta.story()
